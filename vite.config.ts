/*
 * SPDX-License-Identifier: MPL-2.0
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */
/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base matches the GitHub Pages path: https://<user>.github.io/Plant-it/
export default defineConfig({
  base: '/Plant-it/',
  plugins: [react()],
  build: {
    rollupOptions: {
      // The app, plus the sign-up landing page at /Plant-it/join/.
      input: {
        main: 'index.html',
        join: 'join/index.html',
      },
    },
  },
  test: {
    include: ['src/**/*.test.ts'],
    passWithNoTests: true,
  },
})
