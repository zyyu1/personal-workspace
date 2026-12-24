import '@testing-library/jest-dom/vitest'
import { beforeEach } from 'vitest'

// Existing suites assert English text, so tests start in `en`; i18n tests override this.
const startInEnglish=()=>{if(typeof window!=='undefined')window.localStorage.setItem('pws.locale','en')}
startInEnglish()
beforeEach(startInEnglish)
