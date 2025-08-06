/*
You know how in Mathematics, you can write something like 1 < 2 < 3 
and it would be completely fine? Let's re-create that functionality!

You need to create a class called "Relational", which takes a single argument for its initial value. 
Then, by calling various methods, such as .equals(value) or .lessThan(value), 
we can build a similar expression you could do in Mathematics. 
Albeit with a load more characters.

You need to implement the following methods:
  .equals(value), .notEquals(value)
  .lessThan(value), .lessThanOrEqualTo(value)
  .greaterThan(value), .greaterThanOrEqualTo(value)
  .passed() should also return the evaluated expression as a true or false value.

And each much be able to compound with the previous statement.
For example: new Relational(1).lessThan(2).lessThan(3).passed() should be 
equivalent to the Mathematical 1 < 2 < 3, or the code (1 < 2) && (2 < 3).

You could, of course have longer expressions like 1 < 2 < 3 < 4 < 5, 
or even crazy, kinda useless stuff like 1 < 3 > 2 != 4.
*/


// Solution

function Relational(value) {
  this._value = value;
  this._passed = true;
}
let makeTest = function(test) {
  return function(value) {
    this._passed = this._passed && test(this._value, value);
    this._value = value;
    return this;
  };
};
Relational.prototype = {
  passed: function(){ return this._passed; },
  equals: makeTest(function(a,b){ return a === b; }),
  notEquals: makeTest(function(a,b){ return a !== b; }),
  lessThan: makeTest(function(a,b){ return a < b; }),
  lessThanOrEqualTo: makeTest(function(a,b){ return a <= b; }),
  greaterThan: makeTest(function(a,b){ return a > b; }),
  greaterThanOrEqualTo: makeTest(function(a,b){ return a >= b; })
};

// or

function Relational(value) {
  this.value = value; 
  this.bool = true; 
};

Relational.prototype.passed = function() { 
  return this.bool; 
};

[ ["equals", "==="],
  ["notEquals", "!=="],
  ["lessThan", "<"], 
  ["lessThanOrEqualTo", "<="],
  ["greaterThan", ">"],
  ["greaterThanOrEqualTo", ">="] ].forEach( function(x) { 
    Relational.prototype[x[0]] = function(value) { 
      this.bool = this.bool && eval(this.value + x[1] + value);
      this.value = value;
      return this;
    }
  });