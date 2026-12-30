import assert from "node:assert/strict";
import { test } from "node:test";

Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: () => null },
});
const { cartReducer, initialState } = await import("../src/reducers/cart-reducer.ts");

const [primera, segunda] = initialState.data;
const inicial = () => ({ data: initialState.data, cart: [] });
const agregar = (estado, guitarra) => cartReducer(estado, { type: "add-to-cart", payload: guitarra });
const cantidades = (estado) => estado.cart.map(({ id, quantity }) => [id, quantity]);

test("agrega modelos distintos y acumula unidades sin duplicar ni mutar el carrito", () => {
    const anterior = agregar(agregar(inicial(), primera), segunda);
    const actual = agregar(anterior, primera);

    assert.deepEqual(cantidades(actual), [[primera.id, 2], [segunda.id, 1]]);
    assert.deepEqual(cantidades(anterior), [[primera.id, 1], [segunda.id, 1]]);
    assert.equal(actual.cart[0].price, primera.price);
});

test("respeta el máximo de cinco al agregar y al aumentar", () => {
    let estado = agregar(inicial(), primera);
    for (let i = 0; i < 4; i++) {
        estado = cartReducer(estado, { type: "increment-quantity", payload: estado.cart[0] });
    }

    assert.deepEqual(cantidades(estado), [[primera.id, 5]]);
    const aumentado = cartReducer(estado, { type: "increment-quantity", payload: estado.cart[0] });
    assert.deepEqual(cantidades(aumentado), [[primera.id, 5]]);
    assert.deepEqual(cantidades(agregar(estado, primera)), [[primera.id, 5]]);
});

test("disminuye la cantidad sin bajar de una unidad", () => {
    const estado = agregar(agregar(inicial(), primera), primera);
    const reducir = (actual) => cartReducer(actual, { type: "decrement-quantity", payload: actual.cart[0] });

    const reducido = reducir(estado);
    assert.deepEqual(cantidades(reducido), [[primera.id, 1]]);
    assert.deepEqual(cantidades(reducir(reducido)), [[primera.id, 1]]);
});

test("quita solo el modelo indicado y permite vaciar todo el carrito", () => {
    const estado = agregar(agregar(inicial(), primera), segunda);
    const restante = cartReducer(estado, { type: "remove-to-cart", payload: primera });

    assert.deepEqual(cantidades(restante), [[segunda.id, 1]]);
    assert.deepEqual(cartReducer(estado, { type: "clear-cart" }).cart, []);
});