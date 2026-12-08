import React from 'react';
import { Bloom, BrightnessContrast, EffectComposer, Vignette } from '@react-three/postprocessing';

/**
 * Motor de imagen de la escena: antialiasing por multisampling, bloom sobre los
 * neones, un pequeño ajuste de contraste y viñeta para el acabado cinematográfico.
 */
const PostFX: React.FC = () => (
  <EffectComposer multisampling={2} disableNormalPass>
    <Bloom
      intensity={0.5}
      luminanceThreshold={0.72}
      luminanceSmoothing={0.25}
      mipmapBlur
      radius={0.55}
    />
    <BrightnessContrast brightness={0.02} contrast={0.12} />
    <Vignette offset={0.28} darkness={0.65} />
  </EffectComposer>
);

export default PostFX;
