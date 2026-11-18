import * as THREE from 'three';

export function buildSky(ctx) {
  const { THREE, scene } = ctx;

// ---- Sky dome ----
  const skyU = {
    top: { value: new THREE.Color() },
    hor: { value: new THREE.Color() },
    sunDir: { value: new THREE.Vector3(0, 1, 0) },
    moonDir: { value: new THREE.Vector3(0, -1, 0) },
    night: { value: 0 },
    sunVis: { value: 1 },
  };
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(500, 32, 16),
    new THREE.ShaderMaterial({
      uniforms: skyU,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader:
        'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 vD;uniform vec3 top,hor,sunDir,moonDir;uniform float night,sunVis;
float hs(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
void main(){vec3 d=normalize(vD);float e=clamp(d.y,0.,1.);vec3 c=mix(hor,top,pow(e,.5));
float sd=max(dot(d,normalize(sunDir)),0.);c+=vec3(1.,.85,.6)*(pow(sd,1200.)*4.+pow(sd,10.)*.2)*sunVis;
float md=max(dot(d,normalize(moonDir)),0.);c+=vec3(.85,.92,1.)*pow(md,2500.)*2.5*night;
float s=step(.997,hs(floor(d*260.)))*night*smoothstep(.04,.3,d.y);c+=vec3(s);
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,
    })
  );
  sky.renderOrder = -1;
  sky.frustumCulled = false;
  scene.add(sky);

  Object.assign(ctx, { sky, skyU });
}
