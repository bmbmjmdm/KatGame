/**
 * @format
 */

import 'react-native';
import React from 'react';
import {Home} from '../app/Home';

// Note: import explicitly to use the types shipped with jest.
import {expect, it, jest} from '@jest/globals';

// Note: test renderer must be required after react-native.
import renderer, {act} from 'react-test-renderer';

jest.useFakeTimers();

it('renders correctly', async () => {
  let tree: renderer.ReactTestRenderer | undefined;
  await act(async () => {
    tree = renderer.create(<Home />);
  });
  expect(tree?.toJSON()).toBeTruthy();
  await act(async () => tree?.unmount());
});
