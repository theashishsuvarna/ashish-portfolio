// Advect milk pigment through a small surface grid. Each cell samples the previous
// concentration upstream, so a stir stretches a ribbon and diffusion softens it.
function milkSurface() {
  const side = 112, layer = document.createElement('canvas');
  layer.width = layer.height = side;
  const paint = layer.getContext('2d'), pixels = paint.createImageData(side, side);
  let dye = new Float32Array(side * side), next = dye.slice(), age = 0;
  let started = false, accumulator = 0;
  function pour() {
    if (started && age < 2) return;
    age=0;
    started = true;
    for (let j = 1; j < side-1; j++) for (let i = 1; i < side-1; i++) {
      const x=(i-56)/52, y=(j-56)/52, r=Math.hypot(x,y), angle=Math.atan2(y,x);
      const ribbon=(r-.58-.12*Math.sin(2*angle+.4)-.045*Math.cos(5*angle))/.10;
      dye[j*side+i]=Math.max(dye[j*side+i],Math.exp(-ribbon*ribbon)*Math.max(0,.45+.55*Math.cos(angle+.6)));
    }
  }
  function evolve(dt, tip, current) {
    if (!started) return;
    accumulator += dt;
    if (accumulator < 1.8) return;
    const step=Math.min(3,accumulator); accumulator=0;age+=step*.015;
    const tx=56+tip.x*.55, ty=56+tip.y*.55;
    for(let j=1;j<side-1;j++) for(let i=1;i<side-1;i++) {
      const k=j*side+i, x=i-56, y=j-56;
      const radius=(x*x+y*y)/3000;
      if(radius>1){next[k]=0;continue;}
      const dx=i-tx,dy=j-ty;
      const wake=Math.exp(-(dx*dx+dy*dy)/190);
      const shear=current*step*(.015+.036*(1-radius));
      const eddy=current*step*.16*wake;
      const sx=Math.max(1,Math.min(side-2,i+y*shear+dy*eddy-tip.vx*wake*.44));
      const sy=Math.max(1,Math.min(side-2,j-x*shear-dx*eddy-tip.vy*wake*.44));
      const ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy,n=iy*side+ix;
      const sample=(dye[n]*(1-fx)+dye[n+1]*fx)*(1-fy)+(dye[n+side]*(1-fx)+dye[n+side+1]*fx)*fy;
      next[k]=sample*.96+.01*(dye[k-1]+dye[k+1]+dye[k-side]+dye[k+side]);
      const alpha=Math.min(.87,next[k]*1.42 + .10*(1-Math.exp(-age*.35)));
      pixels.data[k*4]=248;pixels.data[k*4+1]=239;pixels.data[k*4+2]=201;pixels.data[k*4+3]=Math.round(alpha*255);
    }
    [dye,next]=[next,dye];paint.putImageData(pixels,0,0);
  }
  return {layer,pour,evolve,reset(){started=false;age=accumulator=0;dye.fill(0);next.fill(0);pixels.data.fill(0);paint.clearRect(0,0,side,side);}};
}
