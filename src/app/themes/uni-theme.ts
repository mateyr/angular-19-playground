import { definePreset } from '@primeng/themes';
import Lara from '@primeng/themes/lara';
import { palette } from '@primeng/themes';

// El color se tomó del sistema de notas en línea
const primary = palette('#003782');

const UniPreset = definePreset(Lara, {
  semantic: {
    primary,
  },
  components: {
    menubar: {
      root: {
        padding: '8px 24px',
      },
    },
  },
});

export default UniPreset;
