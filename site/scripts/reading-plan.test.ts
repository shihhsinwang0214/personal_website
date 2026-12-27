import test from 'node:test';
import assert from 'node:assert/strict';
import { courseReadingPlan } from '../src/lib/readingPlan.ts';
import { courseReadingNotes, courseByKey, type NoteEntry } from '../src/lib/notes.ts';

const items = [{ slug:'first',lang:'zh' },{ slug:'second',lang:'zh' },{ slug:'third',lang:'en' }];
test('opening a note does not make resume skip to the following note', () => {
  assert.deepEqual(courseReadingPlan(items,'dma',{...items[0],courseKey:'dma'},new Set(['first'])), {index:0,resume:true,nextIndex:1});
});
test('next means the immediate successor, including a previously visited note', () => {
  assert.deepEqual(courseReadingPlan(items,'dma',{...items[0],courseKey:'dma'},new Set(['first','second'])), {index:0,resume:true,nextIndex:1});
});
test('resume matches both course and actual reading language', () => {
  assert.equal(courseReadingPlan(items,'dma',{...items[1],courseKey:'other'}).resume,false);
  assert.equal(courseReadingPlan(items,'dma',{slug:'second',lang:'en',courseKey:'dma'}).resume,false);
  assert.equal(courseReadingPlan(items,'dma',{...items[2],courseKey:'dma'}).resume,true);
});
test('empty courses and last notes do not produce a fabricated successor', () => {
  assert.deepEqual(courseReadingPlan([],'dma'),{index:-1,resume:false,nextIndex:-1});
  assert.equal(courseReadingPlan(items,'dma',{...items[2],courseKey:'dma'}).nextIndex,-1);
});
test('course order crosses unit boundaries, preserves originals, and excludes other courses', () => {
  const course=courseByKey('diffusion-models-applications')!;
  const make=(slug:string, group:string, lang:'zh'|'en', status='available')=>({data:{slug,group,lang,status,category:'courses'}} as NoteEntry);
  const end=make('dma-w3-5-lab',course.lectures[0].group,'en');
  const missing=make('dma-w4-0-why-not-diffusion',course.lectures[1].group,'en','missing');
  const original=make(missing.data.slug,missing.data.group,'zh');
  const other=make('math-m0-0-gradient',courseByKey('mathematical-foundations')!.lectures[0].group,'en');
  const sequence=courseReadingNotes([missing,other,original,end],course,'en');
  assert.deepEqual(sequence.map(n=>[n.data.slug,n.data.lang]),[[end.data.slug,'en'],[original.data.slug,'zh']]);
});
