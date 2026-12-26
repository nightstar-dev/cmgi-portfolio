import test from 'node:test';
import assert from 'node:assert/strict';
import {evaluateAttendance,serviceKey,nextReference} from '../demo/rules.mjs';
test('three and five synthetic absences reach illustrative review levels',()=>{
 assert.equal(evaluateAttendance(['absent','absent','absent']).level,'Example review flag');
 assert.equal(evaluateAttendance(Array(5).fill('absent')).level,'High example flag');
});
test('approved absences and present events interrupt streaks',()=>{
 assert.equal(evaluateAttendance(['absent','approved','absent']).streak,1);
 assert.equal(evaluateAttendance(['absent','present']).streak,0);
});
test('missing reports do not count as absences',()=>{
 const r=evaluateAttendance(['absent','missing','absent']);
 assert.equal(r.absent,2); assert.equal(r.missing,1); assert.equal(r.streak,1);
});
test('pre-membership events are not eligible',()=>assert.equal(evaluateAttendance(['ineligible','absent']).absent,1));
test('same date and type in separate groups produce different keys',()=>assert.notEqual(serviceKey('2030-01-01','Example event','Group A'),serviceKey('2030-01-01','Example event','Group B')));
test('independent counters preserve other record types',()=>{
 const r=nextReference({GRP:4,MEM:12},'GRP');assert.equal(r.reference,'GRP-0005');assert.equal(r.counter.MEM,12);
});
test('invalid attendance state is rejected',()=>assert.throws(()=>evaluateAttendance(['unknown']),/Unknown/));
test('service identity requires all fields and normalizes whitespace',()=>{
 assert.throws(()=>serviceKey('2030-01-01','','Group A'));
 assert.equal(serviceKey('2030-01-01',' Event ','Group A'),serviceKey('2030-01-01','Event','Group A'));
});
test('unknown or exhausted reference counter is rejected',()=>{
 assert.throws(()=>nextReference({GRP:0},'MEM'));
 assert.throws(()=>nextReference({GRP:Number.MAX_SAFE_INTEGER},'GRP'));
});
