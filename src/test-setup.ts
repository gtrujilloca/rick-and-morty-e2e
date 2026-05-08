import '@angular/compiler';
import '@testing-library/jest-dom';
import { ɵresolveComponentResources as resolveComponentResources } from '@angular/core';
import { getTestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { beforeAll } from 'vitest';

const testBed = getTestBed();

// Guard against double-initialization when Vitest re-evaluates setupFiles across workers
if (!testBed.platform) {
  testBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
}

beforeAll(async () => {
  await resolveComponentResources((url: string) =>
    Promise.resolve(new Response('', { status: 200 })),
  );
});
