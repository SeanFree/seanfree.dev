export type AttributeValues<K extends readonly string[]> = {
  -readonly [I in keyof K]: number
}

type AttributesIteratorFunc<K extends readonly string[], R = void> = (
  values: AttributeValues<K>,
  index: number,
) => R

export class Attributes<const K extends readonly string[]> {
  readonly count: number
  readonly keys: K

  private values: Float32Array

  constructor(count: number, keys: K) {
    this.count = count
    this.keys = keys
    this.values = new Float32Array(count * this.spread)
  }

  get spread() {
    return this.keys.length
  }

  get length() {
    return this.values.length
  }

  set(a: ArrayLike<number>, i: number, normalize = false) {
    if (normalize) i *= this.spread

    this.values.set(a, i)
  }

  get(i: number, normalize = false) {
    if (normalize) i *= this.spread

    return this.values.subarray(
      i,
      i + this.spread,
    ) as unknown as AttributeValues<K>
  }

  forEach(cb: AttributesIteratorFunc<K>) {
    let i = 0
    let j = 0

    for (; i < this.length; i += this.spread, j++) {
      cb(this.get(i), j)
    }
  }

  map(cb: AttributesIteratorFunc<K, AttributeValues<K>>) {
    let i = 0
    let j = 0

    for (; i < this.length; i += this.spread, j++) {
      this.set(cb(this.get(i), j), i)
    }
  }

  reverseMap(cb: AttributesIteratorFunc<K, AttributeValues<K>>) {
    let i = this.length - this.spread
    let j = this.count - 1

    for (; i >= 0; i -= this.spread, j--) {
      this.set(cb(this.get(i), j), i)
    }
  }
}
