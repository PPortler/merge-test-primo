# merge-test-primo

โปรเจกต์ TypeScript + Jest สำหรับโจทย์ **Merge 3 arrays** ให้เป็นอาเรย์ที่เรียงจากน้อยไปมาก (ascending)

## โจทย์
Implement ฟังก์ชัน:

```ts
merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[]
```

เงื่อนไขอินพุต:
- `collection_1` และ `collection_3` **เรียงจากน้อยไปมาก** (min(0) -> max)
- `collection_2` **เรียงจากมากไปน้อย** (max -> min(0))

ผลลัพธ์:
- คืนค่าอาเรย์ใหม่ที่เป็นการรวมสมาชิกทั้งหมด และ **เรียงจากน้อยไปมาก**

ข้อกำหนด:
- ห้ามใช้เมธอด `Array.prototype.sort()`

## โครงสร้างโปรเจกต์

```
src/
  merge.ts
tests/
  merge.test.ts
jest.config.js
tsconfig.json
package.json
```

- โค้ดฟังก์ชันอยู่ที่ `src/merge.ts`
- Unit test อยู่ที่ `tests/merge.test.ts`

## ติดตั้ง dependency

```bash
npm install
```

## รัน Unit Test

```bash
npm test
```

## รันโค้ดเพื่อดูผลลัพธ์ (ตัวอย่าง)

```bash
npx ts-node src/merge.ts
```

คาดหวังผลลัพธ์:

```txt
[ 1, 2, 3, 4, 5, 6, 7, 8, 10 ]
```