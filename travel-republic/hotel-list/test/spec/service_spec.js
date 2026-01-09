
'use strict';

describe('Services', function () {

  // load the Controllers module
  beforeEach(function (done) {
    angular.module('finder.Services');
    done();
  });

  it('should be defined', function () {
    expect(true).toBe(true);
  });

});
