import{t as e}from"./P3Pd_6ND.js";import{A as t,D as n,F as r,I as i,J as a,K as o,N as s,P as c,Q as l,R as u,T as d,W as f,Z as p,_ as m,c as h,k as g,l as _,m as v,n as y,nt as b,r as x,tt as S,v as C}from"./B-jaImVN.js";import"./Du7zg3u0.js";import{t as w}from"./Cb6rz7dU.js";var T=typeof Float32Array<`u`?Float32Array:Array;function E(){var e=new T(16);return T!=Float32Array&&(e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0),e[0]=1,e[5]=1,e[10]=1,e[15]=1,e}function D(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function ee(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3],s=t[4],c=t[5],l=t[6],u=t[7],d=t[8],f=t[9],p=t[10],m=t[11],h=t[12],g=t[13],_=t[14],v=t[15],y=n[0],b=n[1],x=n[2],S=n[3];return e[0]=y*r+b*s+x*d+S*h,e[1]=y*i+b*c+x*f+S*g,e[2]=y*a+b*l+x*p+S*_,e[3]=y*o+b*u+x*m+S*v,y=n[4],b=n[5],x=n[6],S=n[7],e[4]=y*r+b*s+x*d+S*h,e[5]=y*i+b*c+x*f+S*g,e[6]=y*a+b*l+x*p+S*_,e[7]=y*o+b*u+x*m+S*v,y=n[8],b=n[9],x=n[10],S=n[11],e[8]=y*r+b*s+x*d+S*h,e[9]=y*i+b*c+x*f+S*g,e[10]=y*a+b*l+x*p+S*_,e[11]=y*o+b*u+x*m+S*v,y=n[12],b=n[13],x=n[14],S=n[15],e[12]=y*r+b*s+x*d+S*h,e[13]=y*i+b*c+x*f+S*g,e[14]=y*a+b*l+x*p+S*_,e[15]=y*o+b*u+x*m+S*v,e}function O(e,t,n){var r=n[0],i=n[1],a=n[2],o,s,c,l,u,d,f,p,m,h,g,_;return t===e?(e[12]=t[0]*r+t[4]*i+t[8]*a+t[12],e[13]=t[1]*r+t[5]*i+t[9]*a+t[13],e[14]=t[2]*r+t[6]*i+t[10]*a+t[14],e[15]=t[3]*r+t[7]*i+t[11]*a+t[15]):(o=t[0],s=t[1],c=t[2],l=t[3],u=t[4],d=t[5],f=t[6],p=t[7],m=t[8],h=t[9],g=t[10],_=t[11],e[0]=o,e[1]=s,e[2]=c,e[3]=l,e[4]=u,e[5]=d,e[6]=f,e[7]=p,e[8]=m,e[9]=h,e[10]=g,e[11]=_,e[12]=o*r+u*i+m*a+t[12],e[13]=s*r+d*i+h*a+t[13],e[14]=c*r+f*i+g*a+t[14],e[15]=l*r+p*i+_*a+t[15]),e}function k(e,t,n){var r=n[0],i=n[1],a=n[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function A(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[4],o=t[5],s=t[6],c=t[7],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=a*i+l*r,e[5]=o*i+u*r,e[6]=s*i+d*r,e[7]=c*i+f*r,e[8]=l*i-a*r,e[9]=u*i-o*r,e[10]=d*i-s*r,e[11]=f*i-c*r,e}function j(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[8],u=t[9],d=t[10],f=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i-l*r,e[1]=o*i-u*r,e[2]=s*i-d*r,e[3]=c*i-f*r,e[8]=a*r+l*i,e[9]=o*r+u*i,e[10]=s*r+d*i,e[11]=c*r+f*i,e}function M(e,t,n){var r=Math.sin(n),i=Math.cos(n),a=t[0],o=t[1],s=t[2],c=t[3],l=t[4],u=t[5],d=t[6],f=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=a*i+l*r,e[1]=o*i+u*r,e[2]=s*i+d*r,e[3]=c*i+f*r,e[4]=l*i-a*r,e[5]=u*i-o*r,e[6]=d*i-s*r,e[7]=f*i-c*r,e}function N(e,t,n,r,i){var a=1/Math.tan(t/2);if(e[0]=a/n,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,i!=null&&i!==1/0){var o=1/(r-i);e[10]=(i+r)*o,e[14]=2*i*r*o}else e[10]=-1,e[14]=-2*r;return e}var P=N;function te(e,t,n,r,i,a,o){var s=1/(t-n),c=1/(r-i),l=1/(a-o);return e[0]=-2*s,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*c,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*l,e[11]=0,e[12]=(t+n)*s,e[13]=(i+r)*c,e[14]=(o+a)*l,e[15]=1,e}var ne=te;function re(e,t,n,r){var i,a,o,s,c,l,u,d,f,p,m=t[0],h=t[1],g=t[2],_=r[0],v=r[1],y=r[2],b=n[0],x=n[1],S=n[2];return Math.abs(m-b)<1e-6&&Math.abs(h-x)<1e-6&&Math.abs(g-S)<1e-6?D(e):(u=m-b,d=h-x,f=g-S,p=1/Math.sqrt(u*u+d*d+f*f),u*=p,d*=p,f*=p,i=v*f-y*d,a=y*u-_*f,o=_*d-v*u,p=Math.sqrt(i*i+a*a+o*o),p?(p=1/p,i*=p,a*=p,o*=p):(i=0,a=0,o=0),s=d*o-f*a,c=f*i-u*o,l=u*a-d*i,p=Math.sqrt(s*s+c*c+l*l),p?(p=1/p,s*=p,c*=p,l*=p):(s=0,c=0,l=0),e[0]=i,e[1]=s,e[2]=u,e[3]=0,e[4]=a,e[5]=c,e[6]=d,e[7]=0,e[8]=o,e[9]=l,e[10]=f,e[11]=0,e[12]=-(i*m+a*h+o*g),e[13]=-(s*m+c*h+l*g),e[14]=-(u*m+d*h+f*g),e[15]=1,e)}function F(){var e=new T(3);return T!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function ie(e){var t=new T(3);return t[0]=e[0],t[1]=e[1],t[2]=e[2],t}function I(e,t,n){var r=new T(3);return r[0]=e,r[1]=t,r[2]=n,r}function L(e,t,n,r){return e[0]=t,e[1]=n,e[2]=r,e}function ae(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e[2]=t[2]+n[2],e}function oe(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e[2]=t[2]-n[2],e}function se(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e}function R(e,t,n,r){return e[0]=t[0]+n[0]*r,e[1]=t[1]+n[1]*r,e[2]=t[2]+n[2]*r,e}function z(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function ce(e,t){var n=t[0],r=t[1],i=t[2],a=n*n+r*r+i*i;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function B(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function V(e,t,n){var r=t[0],i=t[1],a=t[2],o=n[0],s=n[1],c=n[2];return e[0]=i*c-a*s,e[1]=a*o-r*c,e[2]=r*s-i*o,e}var H=oe;(function(){var e=F();return function(t,n,r,i,a,o){var s,c;for(n||=3,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2];return t}})();function U(){var e=new T(4);return T!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0,e[3]=0),e}function W(e,t,n,r){var i=new T(4);return i[0]=e,i[1]=t,i[2]=n,i[3]=r,i}function G(e,t,n,r,i){return e[0]=t,e[1]=n,e[2]=r,e[3]=i,e}function K(e,t,n){var r=t[0],i=t[1],a=t[2],o=t[3];return e[0]=n[0]*r+n[4]*i+n[8]*a+n[12]*o,e[1]=n[1]*r+n[5]*i+n[9]*a+n[13]*o,e[2]=n[2]*r+n[6]*i+n[10]*a+n[14]*o,e[3]=n[3]*r+n[7]*i+n[11]*a+n[15]*o,e}(function(){var e=U();return function(t,n,r,i,a,o){var s,c;for(n||=4,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],e[2]=t[s+2],e[3]=t[s+3],a(e,e,o),t[s]=e[0],t[s+1]=e[1],t[s+2]=e[2],t[s+3]=e[3];return t}})();function le(){var e=new T(2);return T!=Float32Array&&(e[0]=0,e[1]=0),e}function q(e,t){var n=new T(2);return n[0]=e,n[1]=t,n}(function(){var e=le();return function(t,n,r,i,a,o){var s,c;for(n||=2,r||=0,c=i?Math.min(i*n+r,t.length):t.length,s=r;s<c;s+=n)e[0]=t[s],e[1]=t[s+1],a(e,e,o),t[s]=e[0],t[s+1]=e[1];return t}})();var ue=class{nextEntity;componentStore;constructor(){this.nextEntity=0,this.componentStore=new Map}createEntity(){return this.nextEntity++}addComponent(e,t){let n=t.constructor.name;this.componentStore.has(n)||this.componentStore.set(n,new Map),this.componentStore.get(n).set(e,t)}getComponents(e){let t=e.name;return this.componentStore.get(t)||new Map}},de=class{isFreeCamActive;activeCameraEntityID;isDebug;selectedEntityID;constructor(){this.isFreeCamActive=!1,this.activeCameraEntityID=-1,this.isDebug=!0,this.selectedEntityID=-1}},fe=class{name;kd;map_kd;ks;ka;ns;d;illum;scrollSpeed;parallaxFactor;spriteSheetDimension;hasTexture=!1;device;texture;view;sampler;textureBindGroup;constantsBuffer;constantsBindGroup;pipeline;async init(e,t,n,r,i=null){this.device=e,this.name=t.name,this.map_kd=t.map_kd??null,this.kd=t.kd,this.ks=t.ks??F(),this.ka=t.ka??F(),this.ns=t.ns??0,this.d=t.d??0,this.illum=t.illum??0,this.scrollSpeed=t.scrollSpeed??0,this.parallaxFactor=t.parallaxFactor??1,this.spriteSheetDimension=t.spriteSheetDimension??q(1,1),this.pipeline=n,this.createConstantGroup(e,r),this.map_kd&&i&&(await this.createTextureGroup(e,i),this.hasTexture=!0)}setAnimationData(e){let t=new Float32Array([e[0],e[1],0,0]);this.device.queue.writeBuffer(this.constantsBuffer,80,t)}createConstantGroup(e,t){let n=new Float32Array([this.kd[0],this.kd[1],this.kd[2],1,this.ks[0],this.ks[1],this.ks[2],1,this.ka[0],this.ka[1],this.ka[2],1,this.ns,this.d,this.illum,this.scrollSpeed,this.parallaxFactor,this.spriteSheetDimension[0],this.spriteSheetDimension[1],0,0,0,0,0]);this.constantsBuffer=e.createBuffer({size:n.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,label:`Material ${this.name} ConstBuffer`}),e.queue.writeBuffer(this.constantsBuffer,0,n),this.constantsBindGroup=e.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.constantsBuffer}}],label:`${this.name}_constants`})}async createTextureGroup(e,t){let n;if(!this.map_kd)return;let r=await(await fetch(this.map_kd)).blob(),i=await createImageBitmap(r);await this.loadImageBitmap(e,i),n=this.texture;let a={format:`rgba8unorm`,dimension:`2d`,aspect:`all`,baseMipLevel:0,mipLevelCount:1,baseArrayLayer:0,arrayLayerCount:1},o={addressModeU:`repeat`,addressModeV:`repeat`,minFilter:`nearest`,magFilter:`nearest`,mipmapFilter:`linear`,maxAnisotropy:1};this.view=n.createView(a),this.sampler=e.createSampler(o),this.textureBindGroup=e.createBindGroup({layout:t,entries:[{binding:0,resource:this.view},{binding:1,resource:this.sampler}],label:`${this.name}_textures`})}async loadImageBitmap(e,t){let n={size:{width:t.width,height:t.height},format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT};this.texture=e.createTexture(n),e.queue.copyExternalImageToTexture({source:t},{texture:this.texture},n.size)}},pe=function(e){return e.TexturedShader=`textured`,e.SolidShader=`solid`,e}({}),me=class{materialStore;pipelineCache;device;textureLayout;constantLayout;texturedPipelineLayout;untexturedPipelineLayout;frameGroupLayout;vertexLayout;instanceLayout;constructor(e,t){this.materialStore=new Map,this.pipelineCache=new Map,this.device=e,this.frameGroupLayout=t,this.textureLayout=this.device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,texture:{}},{binding:1,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,sampler:{}}],label:`MaterialTextureLayout`}),this.constantLayout=this.device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}],label:`MaterialConstantLayout`}),this.texturedPipelineLayout=e.createPipelineLayout({bindGroupLayouts:[this.frameGroupLayout,this.constantLayout,this.textureLayout],label:`TexturedMaterialGlobalPipelineLayout`}),this.untexturedPipelineLayout=e.createPipelineLayout({bindGroupLayouts:[this.frameGroupLayout,this.constantLayout],label:`simpleMaterialGlobalPipelineLayout`}),this.vertexLayout={arrayStride:32,attributes:[{shaderLocation:0,format:`float32x3`,offset:0},{shaderLocation:1,format:`float32x3`,offset:12},{shaderLocation:2,format:`float32x2`,offset:24}]},this.instanceLayout={arrayStride:64,stepMode:`instance`,attributes:[{shaderLocation:4,offset:0,format:`float32x4`},{shaderLocation:5,offset:16,format:`float32x4`},{shaderLocation:6,offset:32,format:`float32x4`},{shaderLocation:7,offset:48,format:`float32x4`}]}}async createMaterial(e,t=null,n=pe.SolidShader){if(!this.materialStore.has(e)){t||={name:e,kd:I(1,1,1)};let r=this.getPipeline(n),i=new fe;t.map_kd?await i.init(this.device,t,r,this.constantLayout,this.textureLayout):await i.init(this.device,t,r,this.constantLayout),this.materialStore.set(e,i)}console.log(`Material Created: ${e}`)}getMaterial(e){let t=null;return this.materialStore.has(e)&&(t=this.materialStore.get(e)),t}getPipeline(e){if(this.pipelineCache.has(e))return this.pipelineCache.get(e)}async createPipeline(e){let t=e.doAlpha??!1,n=e.useTexture??!1,r=e.topology??`triangle-list`,i,a=``;i=n?this.texturedPipelineLayout:this.untexturedPipelineLayout;let o=[{format:navigator.gpu.getPreferredCanvasFormat(),blend:void 0}],s={format:`depth24plus-stencil8`,depthCompare:`less-equal`,depthWriteEnabled:!0};t&&(o[0].blend={color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`,operation:`add`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`,operation:`add`}},s.depthWriteEnabled=!1,s.depthCompare=`less-equal`,a=`ALPHA`);let c=await this.device.createRenderPipelineAsync({layout:i,vertex:{module:this.device.createShaderModule({code:e.shaderCode,label:`ShaderVariant:${e.shaderID}`}),entryPoint:`vs_main`,buffers:[this.vertexLayout,this.instanceLayout]},fragment:{module:this.device.createShaderModule({code:e.shaderCode}),entryPoint:`fs_main`,targets:o},primitive:{topology:r,cullMode:`none`},depthStencil:s,label:`${e.shaderID} Pipeline${` `+a}`});this.pipelineCache.set(e.shaderID,c)}},J=function(e){return e.None=`NONE`,e.Down=`DOWN`,e.Held=`HELD`,e.Up=`UP`,e}({}),he=class{canvas;w=J.None;a=J.None;s=J.None;d=J.None;q=J.None;e=J.None;f=J.None;c=J.None;shift=J.None;primary=J.None;secondary=J.None;movementX=0;movementY=0;constructor(e){this.canvas=e,this.initialize()}initialize(){this.canvas.addEventListener(`keydown`,this.keyDown.bind(this)),this.canvas.addEventListener(`keyup`,this.keyUp.bind(this)),this.canvas.addEventListener(`mousedown`,this.mouseDown.bind(this)),this.canvas.addEventListener(`mouseup`,this.mouseUp.bind(this)),this.canvas.addEventListener(`mousemove`,this.mouseMove.bind(this))}keyDown(e){let t=e.key.toLowerCase();this[t]!==void 0&&this[t]!=J.Held&&(this[t]=J.Down),e.shiftKey&&this.shift!=J.Held&&(this.shift=J.Down)}keyUp(e){let t=e.key.toLowerCase();this[t]!==void 0&&(this[t]=J.Up),e.shiftKey&&(this.shift=J.Up)}mouseDown(e){(e.buttons&1)>0&&(this.primary=J.Down),(e.buttons&2)>0&&(this.secondary=J.Down)}mouseUp(e){(e.buttons&1)>0&&(this.primary=J.Up),(e.buttons&2)>0&&(this.secondary=J.Up)}mouseMove(e){this.movementX+=e.movementX,this.movementY+=e.movementY}advanceKeyPress(e){return e==J.Down?J.Held:e==J.Up?J.None:e}updateInputs(){this.w=this.advanceKeyPress(this.w),this.a=this.advanceKeyPress(this.a),this.s=this.advanceKeyPress(this.s),this.d=this.advanceKeyPress(this.d),this.q=this.advanceKeyPress(this.q),this.e=this.advanceKeyPress(this.e),this.f=this.advanceKeyPress(this.f),this.c=this.advanceKeyPress(this.c),this.shift=this.advanceKeyPress(this.shift),this.primary=this.advanceKeyPress(this.primary),this.secondary=this.advanceKeyPress(this.secondary),this.consumeMouse()}consumeMouse(){let e={x:this.movementX,y:this.movementY};return this.movementX=0,this.movementY=0,e}},ge=`// use vec4f for alignment 
struct QuadData {
    p0_1: vec4f,
    p0_2: vec4f,
    p1_1: vec4f,
    p1_2: vec4f,
    p2_1: vec4f,
    p2_2: vec4f,
    p3_1: vec4f,
    p3_2: vec4f,
};

struct Uniforms {
    gridDim: vec4u
}

struct Point {
    // FORMAT 
    // pos pos pos norm norm norm uv uv 
    data1: vec4f,
    data2: vec4f,
}

@group(0) @binding(0) var<uniform> quad_data: QuadData;
@group(0) @binding(1) var<uniform> uniforms: Uniforms;
@group(0) @binding(2) var<storage, read_write> output_points: array<Point>;
@group(0) @binding(3) var<storage, read_write> output_index: array<u32>;

override blockSize = 8;


fn generatePoints(x: u32, y: u32) {
    var index: u32 = ((y * uniforms.gridDim.x) + x);

    let maxX = uniforms.gridDim.x-1;
    let maxY = uniforms.gridDim.y-1;

    var x_part = 0f;
    var y_part = 0f;

    if x != 0 {
        x_part = f32(x) / f32(maxX);
    }
    if y != 0 {
        y_part = f32(y) / f32(maxY);
    }

    var p_x_top = mix(quad_data.p0_1.xyz, quad_data.p3_1.xyz, x_part);
    var p_x_bottom = mix(quad_data.p1_1.xyz, quad_data.p2_1.xyz, x_part);
    var p1 = mix(p_x_bottom, p_x_top, y_part);

    var p1_data1 = vec4f(p1.xyz, 1.0);
    var p1_data2 = vec4f(1, 1, 0, 1.0);

    output_points[index].data1 = p1_data1;
    output_points[index].data2 = p1_data2;
}

fn createIndex(x: u32, y: u32) {

    var index = 3 * (u32(max((i32(x) * 2 -1), 0)) + (y * (2 * (uniforms.gridDim.x-1)))) ;
    var offset = 0u;

    let xBoundMax = uniforms.gridDim.x -1;

    // left triangle
    if x > 0 {
        output_index[index + 0] = (y * uniforms.gridDim.x + x);
        output_index[index + 1] = ((y) * uniforms.gridDim.x + (x - 1));
        output_index[index + 2] = ((y + 1) * uniforms.gridDim.x + x);

        offset = 3u;

        if false {
            output_index[index + 0] = 111;
            output_index[index + 1] = x;
            output_index[index + 2] = y;
        }
    }

    // right triangle
    if x < xBoundMax {
        output_index[index + offset] = (y * uniforms.gridDim.x + x);
        output_index[index + offset + 1] = ((y + 1) * uniforms.gridDim.x + x);
        output_index[index + offset + 2] = ((y + 1) * uniforms.gridDim.x + (x + 1));

        if false {
            output_index[index + offset] = 222;
            output_index[index + offset + 1] = x;
            output_index[index + offset + 2] = y;
        }
    }
}

@compute @workgroup_size(blockSize, blockSize)
fn main(
    @builtin(global_invocation_id) global_id: vec3<u32 >
) {
    let total_points: u32 = uniforms.gridDim.x * uniforms.gridDim.y;

    var x = (global_id.x * global_id.y + global_id.x) % uniforms.gridDim.x ;
    var y = (global_id.x * global_id.y + global_id.x) / uniforms.gridDim.x ;

    x = global_id.x;
    y = global_id.y;

    if x * y + x > total_points {
        return;
    }

    generatePoints(x, y);
    createIndex(x, y);
}

`,_e=class{device;computePipeline;bindGroupLayout;GRID_SIZE_X=64;GRID_SIZE_Y=64;TOTAL_POINTS=this.GRID_SIZE_X*this.GRID_SIZE_Y;NUM_INDEX_BUFFER_ELEMENTS=12*((this.GRID_SIZE_X-1)*2*(this.GRID_SIZE_Y-1));POINT_SIZE=32;uniformBuffer;inputQuadBuffer;outputPointsBuffer;outputIndexBuffer;readbackPointsBuffer;readbackIndexBuffer;constructor(e){this.device=e,this.initComputePipeline()}initComputePipeline(){let e=this.device.createShaderModule({label:`Quad Subdivision Compute Shader Module`,code:ge}),t=new Uint32Array([this.GRID_SIZE_X,this.GRID_SIZE_Y,0,0]);this.uniformBuffer=this.device.createBuffer({label:`Uniform Grid Size Buffer`,size:t.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,mappedAtCreation:!0}),new Uint32Array(this.uniformBuffer.getMappedRange()).set(t),this.uniformBuffer.unmap(),this.outputPointsBuffer=this.device.createBuffer({label:`outputPointsBuffer`,size:this.TOTAL_POINTS*this.POINT_SIZE,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_SRC}),this.outputIndexBuffer=this.device.createBuffer({label:`outputIndexBuffer`,size:this.NUM_INDEX_BUFFER_ELEMENTS,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_SRC|GPUBufferUsage.INDEX}),this.bindGroupLayout=this.device.createBindGroupLayout({label:`Compute Bind Group Layout`,entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:`uniform`}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:`uniform`}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:`storage`}}]});let n=this.device.createPipelineLayout({bindGroupLayouts:[this.bindGroupLayout]});this.computePipeline=this.device.createComputePipeline({label:`Quad Subdivision Compute Pipeline`,layout:n,compute:{module:e,entryPoint:`main`}}),this.readbackPointsBuffer=this.device.createBuffer({label:`point readback`,size:this.TOTAL_POINTS*this.POINT_SIZE,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.readbackIndexBuffer=this.device.createBuffer({label:`index readback`,size:this.NUM_INDEX_BUFFER_ELEMENTS,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})}async subdivide(e){this.inputQuadBuffer||=this.device.createBuffer({label:`Input Quad Corner Buffer`,size:e.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.inputQuadBuffer,0,e);let t=this.device.createBindGroup({layout:this.bindGroupLayout,entries:[{binding:0,resource:{buffer:this.inputQuadBuffer}},{binding:1,resource:{buffer:this.uniformBuffer}},{binding:2,resource:{buffer:this.outputPointsBuffer}},{binding:3,resource:{buffer:this.outputIndexBuffer}}]}),n=this.device.createCommandEncoder(),r=n.beginComputePass({label:`Quad Subdivision Compute Pass`});r.setPipeline(this.computePipeline),r.setBindGroup(0,t);let i=Math.ceil(this.GRID_SIZE_X/8),a=Math.ceil(this.GRID_SIZE_Y/8);r.dispatchWorkgroups(i,a),r.end(),n.copyBufferToBuffer(this.outputPointsBuffer,0,this.readbackPointsBuffer,0,this.readbackPointsBuffer.size),n.copyBufferToBuffer(this.outputIndexBuffer,0,this.readbackIndexBuffer,0,this.readbackIndexBuffer.size),this.device.queue.submit([n.finish()]),await this.readbackPointsBuffer.mapAsync(GPUMapMode.READ),await this.readbackIndexBuffer.mapAsync(GPUMapMode.READ);let o=this.readbackPointsBuffer.getMappedRange(),s=this.readbackIndexBuffer.getMappedRange(),c=new Float32Array(o).slice(),l=new Uint32Array(s).slice();return this.readbackPointsBuffer.unmap(),this.readbackIndexBuffer.unmap(),[c,l]}},ve=class{inputManager;constructor(e){this.inputManager=e}update(e,t,n,r,i){if(!r.isFreeCamActive)return;let a=I(0,1,0),o=r.activeCameraEntityID,s=e.get(o),c=t.get(o),l=n.get(o);if(!s||!c||!l)return;let u=this.inputManager.consumeMouse(),d=0,f=0,p=0;l.eulers[0]-=u.y*s.mouseSpeed*i,l.eulers[1]-=u.x*s.mouseSpeed*i;let m=Math.PI/180*89;l.eulers[0]=Math.max(-m,Math.min(m,l.eulers[0]));let h=E();j(h,h,l.eulers[1]),A(h,h,l.eulers[0]),L(c.right,h[0],h[1],h[2]),L(c.forwards,h[8],h[9],h[10]),z(c.forwards,c.forwards);let g=s.speed*i,_=this.inputManager.w===J.Held||this.inputManager.w===J.Down,v=this.inputManager.a===J.Held||this.inputManager.a===J.Down,y=this.inputManager.s===J.Held||this.inputManager.s===J.Down,b=this.inputManager.d===J.Held||this.inputManager.d===J.Down,x=this.inputManager.q===J.Held||this.inputManager.q===J.Down,S=this.inputManager.e===J.Held||this.inputManager.e===J.Down;_&&(d+=g),y&&(d-=g),v&&(f-=g),b&&(f+=g),x&&(p-=g),S&&(p+=g);let C=ie(c.forwards);C[1]=0,ce(C,C),R(l.position,l.position,C,d),R(l.position,l.position,c.right,f),R(l.position,l.position,a,p)}};function ye(e){return e*Math.PI/180}var be=class{device;instanceBuffer;MAX_ENTITIES=1e3;instanceMatrixArray;constructor(e){this.device=e,this.instanceBuffer=this.device.createBuffer({size:64*this.MAX_ENTITIES,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!1,label:`Instance Matrix Buffer`}),this.instanceMatrixArray=new Float32Array(16*this.MAX_ENTITIES)}update(e,t,n){let r=[];for(let[i,a]of t.entries()){let t=e.get(i);if(!t)continue;let o=a.material.hasTexture?a.material.textureBindGroup.label:`NOTEXTURE`,s=`${a.material.pipeline.label}_${a.meshVAO.label}_${o}`,c=a.material.pipeline.label.includes(`ALPHA`),l=0;if(c){let e=t.position[0]-n[0],r=t.position[1]-n[1],i=t.position[2]-n[2];l=e*e+r*r+i*i}r.push({id:i,key:s,transform:t,render:a,isTransparent:c,cameraDistance:l})}r.sort((e,t)=>e.isTransparent===t.isTransparent?e.isTransparent?t.cameraDistance-e.cameraDistance:e.key.localeCompare(t.key):e.isTransparent?1:-1);let i=[],a=[],o=0,s=null,c=null;for(let e of r){e.key!==s&&(c={pipeline:e.render.material.pipeline,constantsBindGroup:e.render.material.constantsBindGroup,meshBuffer:e.render.meshVAO,vertexCount:e.render.vertexCount,instanceCount:0,instanceOffset:o,isTransparent:e.isTransparent,indexed:e.render.indexed,indexBuffer:e.render.indexBuffer,indexCount:e.render.indexCount},e.render.material.hasTexture&&(c.textureBindGroup=e.render.material.textureBindGroup),c.isTransparent?a.push(c):i.push(c),s=e.key);let t=E();O(t,t,e.transform.position),A(t,t,ye(e.transform.eulers[0])),j(t,t,ye(e.transform.eulers[1])),M(t,t,ye(e.transform.eulers[2])),k(t,t,e.transform.scale),this.instanceMatrixArray.set(t,o*16),c.instanceCount++,o++}return o>0&&this.device.queue.writeBuffer(this.instanceBuffer,0,this.instanceMatrixArray,0,o*16),{buffer:this.instanceBuffer,opaqueBatches:i,transparentBatches:a}}},xe=class{globalBindGroup;constructor(e){this.globalBindGroup=e}update(e,t,n,r,i){let a={colorAttachments:[{view:r,loadOp:`load`,storeOp:`store`}],depthStencilAttachment:{view:i.view,depthLoadOp:`load`,depthStoreOp:`store`,stencilLoadOp:`load`,stencilStoreOp:`store`}},o=e.beginRenderPass(a);o.setBindGroup(0,this.globalBindGroup);for(let e of n)o.setPipeline(e.pipeline),o.setBindGroup(1,e.constantsBindGroup),e.textureBindGroup&&o.setBindGroup(2,e.textureBindGroup),o.setVertexBuffer(0,e.meshBuffer),o.setVertexBuffer(1,t),o.draw(e.vertexCount,e.instanceCount,0,e.instanceOffset);o.end()}},Se={Uint16:`uint16`,Uint32:`uint32`},Ce=class{device;globalBindGroup;constructor(e,t){this.device=e,this.globalBindGroup=t}update(e,t,n,r,i){let a={colorAttachments:[{view:r,loadOp:`clear`,storeOp:`store`,clearValue:{r:.1,g:.2,b:.3,a:1}}],depthStencilAttachment:{view:i.view,stencilLoadOp:`clear`,stencilStoreOp:`store`,depthLoadOp:`clear`,depthStoreOp:`store`,depthClearValue:1}},o=e.beginRenderPass(a);o.setBindGroup(0,this.globalBindGroup);for(let e of n)e.indexed&&e.indexBuffer?(o.setPipeline(e.pipeline),o.setBindGroup(1,e.constantsBindGroup),e.textureBindGroup&&o.setBindGroup(2,e.textureBindGroup),o.setVertexBuffer(0,e.meshBuffer),o.setVertexBuffer(1,t),o.setIndexBuffer(e.indexBuffer,Se.Uint32),o.drawIndexed(e.indexCount,e.instanceCount,0,e.instanceOffset)):(o.setPipeline(e.pipeline),o.setBindGroup(1,e.constantsBindGroup),e.textureBindGroup&&o.setBindGroup(2,e.textureBindGroup),o.setVertexBuffer(0,e.meshBuffer),o.setVertexBuffer(1,t),o.draw(e.vertexCount,e.instanceCount,0,e.instanceOffset));o.end()}},we=`@group(0) @binding(0) var<uniform> projectionMatrix: mat4x4<f32>;

@group(1) @binding(0) var atlasSampler: sampler;    
@group(1) @binding(1) var atlasTexture: texture_2d<f32>; 
@group(2) @binding(0) var<uniform> textColor: vec4<f32>;

struct VertexInput {
    @location(0) position: vec2<f32>,
    @location(1) uv: vec2<f32>,
};

struct FragmentOutput {
    @builtin(position) clip_position: vec4<f32>,
    @location(0) @interpolate(perspective, center) frag_uv: vec2<f32>,
};


@vertex
fn vs_main(input: VertexInput) -> FragmentOutput {
    var output: FragmentOutput;
    output.clip_position = projectionMatrix * vec4<f32>(input.position.x, input.position.y, 0.0, 1.0);
    output.frag_uv = input.uv;
    return output;
}


@fragment
fn fs_main(input: FragmentOutput) -> @location(0) vec4<f32> {
    let texel = textureSample(atlasTexture, atlasSampler, input.frag_uv);

    if texel.a < 0.01 {
        discard;
    }


    //return vec4<f32>(textColor.rgb, textColor.a * texel.a);
    return vec4<f32>(1, 1, 1, 1);
}
`,Te=new URL(`../assets/fontAtlas.CMkZOBPd.png`,import.meta.url).href;async function Ee(e){let t=await(await fetch(Te)).blob(),n=await createImageBitmap(t),r=e.createTexture({size:[n.width,n.height,1],format:`rgba8unorm`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});e.queue.copyExternalImageToTexture({source:n},{texture:r},[n.width,n.height]);let i=r.createView(),a=e.createSampler({magFilter:`linear`,minFilter:`linear`}),o=e.createBindGroupLayout({label:`Font Atlas Bind Group Layout (Group 1)`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,sampler:{type:`filtering`}},{binding:1,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:`float`,viewDimension:`2d`}}]});return{atlasBindGroupLayout:o,atlasBindGroup:e.createBindGroup({label:`Font Atlas Bind Group`,layout:o,entries:[{binding:0,resource:a},{binding:1,resource:i}]})}}var De=[{char:`a`,uv:[0,0,.1111111111111111,.1111111111111111],width:32,height:32,advance:32},{char:`b`,uv:[.1111111111111111,0,.2222222222222222,.1111111111111111],width:32,height:32,advance:32},{char:`c`,uv:[.2222222222222222,0,.3333333333333333,.1111111111111111],width:32,height:32,advance:32},{char:`d`,uv:[.3333333333333333,0,.4444444444444444,.1111111111111111],width:32,height:32,advance:32},{char:`e`,uv:[.4444444444444444,0,.5555555555555556,.1111111111111111],width:32,height:32,advance:32},{char:`f`,uv:[.5555555555555556,0,.6666666666666666,.1111111111111111],width:32,height:32,advance:32},{char:`g`,uv:[.6666666666666666,0,.7777777777777778,.1111111111111111],width:32,height:32,advance:32},{char:`h`,uv:[.7777777777777778,0,.8888888888888888,.1111111111111111],width:32,height:32,advance:32},{char:`i`,uv:[.8888888888888888,0,1,.1111111111111111],width:32,height:32,advance:32},{char:`j`,uv:[0,.1111111111111111,.1111111111111111,.2222222222222222],width:32,height:32,advance:32},{char:`k`,uv:[.1111111111111111,.1111111111111111,.2222222222222222,.2222222222222222],width:32,height:32,advance:32},{char:`l`,uv:[.2222222222222222,.1111111111111111,.3333333333333333,.2222222222222222],width:32,height:32,advance:32},{char:`m`,uv:[.3333333333333333,.1111111111111111,.4444444444444444,.2222222222222222],width:32,height:32,advance:32},{char:`n`,uv:[.4444444444444444,.1111111111111111,.5555555555555556,.2222222222222222],width:32,height:32,advance:32},{char:`o`,uv:[.5555555555555556,.1111111111111111,.6666666666666666,.2222222222222222],width:32,height:32,advance:32},{char:`p`,uv:[.6666666666666666,.1111111111111111,.7777777777777778,.2222222222222222],width:32,height:32,advance:32},{char:`q`,uv:[.7777777777777778,.1111111111111111,.8888888888888888,.2222222222222222],width:32,height:32,advance:32},{char:`r`,uv:[.8888888888888888,.1111111111111111,1,.2222222222222222],width:32,height:32,advance:32},{char:`s`,uv:[0,.2222222222222222,.1111111111111111,.3333333333333333],width:32,height:32,advance:32},{char:`t`,uv:[.1111111111111111,.2222222222222222,.2222222222222222,.3333333333333333],width:32,height:32,advance:32},{char:`u`,uv:[.2222222222222222,.2222222222222222,.3333333333333333,.3333333333333333],width:32,height:32,advance:32},{char:`v`,uv:[.3333333333333333,.2222222222222222,.4444444444444444,.3333333333333333],width:32,height:32,advance:32},{char:`w`,uv:[.4444444444444444,.2222222222222222,.5555555555555556,.3333333333333333],width:32,height:32,advance:32},{char:`x`,uv:[.5555555555555556,.2222222222222222,.6666666666666666,.3333333333333333],width:32,height:32,advance:32},{char:`y`,uv:[.6666666666666666,.2222222222222222,.7777777777777778,.3333333333333333],width:32,height:32,advance:32},{char:`z`,uv:[.7777777777777778,.2222222222222222,.8888888888888888,.3333333333333333],width:32,height:32,advance:32},{char:`A`,uv:[.8888888888888888,.2222222222222222,1,.3333333333333333],width:32,height:32,advance:32},{char:`B`,uv:[0,.3333333333333333,.1111111111111111,.4444444444444444],width:32,height:32,advance:32},{char:`C`,uv:[.1111111111111111,.3333333333333333,.2222222222222222,.4444444444444444],width:32,height:32,advance:32},{char:`D`,uv:[.2222222222222222,.3333333333333333,.3333333333333333,.4444444444444444],width:32,height:32,advance:32},{char:`E`,uv:[.3333333333333333,.3333333333333333,.4444444444444444,.4444444444444444],width:32,height:32,advance:32},{char:`F`,uv:[.4444444444444444,.3333333333333333,.5555555555555556,.4444444444444444],width:32,height:32,advance:32},{char:`G`,uv:[.5555555555555556,.3333333333333333,.6666666666666666,.4444444444444444],width:32,height:32,advance:32},{char:`H`,uv:[.6666666666666666,.3333333333333333,.7777777777777778,.4444444444444444],width:32,height:32,advance:32},{char:`I`,uv:[.7777777777777778,.3333333333333333,.8888888888888888,.4444444444444444],width:32,height:32,advance:32},{char:`J`,uv:[.8888888888888888,.3333333333333333,1,.4444444444444444],width:32,height:32,advance:32},{char:`K`,uv:[0,.4444444444444444,.1111111111111111,.5555555555555556],width:32,height:32,advance:32},{char:`L`,uv:[.1111111111111111,.4444444444444444,.2222222222222222,.5555555555555556],width:32,height:32,advance:32},{char:`M`,uv:[.2222222222222222,.4444444444444444,.3333333333333333,.5555555555555556],width:32,height:32,advance:32},{char:`N`,uv:[.3333333333333333,.4444444444444444,.4444444444444444,.5555555555555556],width:32,height:32,advance:32},{char:`O`,uv:[.4444444444444444,.4444444444444444,.5555555555555556,.5555555555555556],width:32,height:32,advance:32},{char:`P`,uv:[.5555555555555556,.4444444444444444,.6666666666666666,.5555555555555556],width:32,height:32,advance:32},{char:`Q`,uv:[.6666666666666666,.4444444444444444,.7777777777777778,.5555555555555556],width:32,height:32,advance:32},{char:`R`,uv:[.7777777777777778,.4444444444444444,.8888888888888888,.5555555555555556],width:32,height:32,advance:32},{char:`S`,uv:[.8888888888888888,.4444444444444444,1,.5555555555555556],width:32,height:32,advance:32},{char:`T`,uv:[0,.5555555555555556,.1111111111111111,.6666666666666666],width:32,height:32,advance:32},{char:`U`,uv:[.1111111111111111,.5555555555555556,.2222222222222222,.6666666666666666],width:32,height:32,advance:32},{char:`V`,uv:[.2222222222222222,.5555555555555556,.3333333333333333,.6666666666666666],width:32,height:32,advance:32},{char:`W`,uv:[.3333333333333333,.5555555555555556,.4444444444444444,.6666666666666666],width:32,height:32,advance:32},{char:`X`,uv:[.4444444444444444,.5555555555555556,.5555555555555556,.6666666666666666],width:32,height:32,advance:32},{char:`Y`,uv:[.5555555555555556,.5555555555555556,.6666666666666666,.6666666666666666],width:32,height:32,advance:32},{char:`Z`,uv:[.6666666666666666,.5555555555555556,.7777777777777778,.6666666666666666],width:32,height:32,advance:32},{char:`1`,uv:[.7777777777777778,.5555555555555556,.8888888888888888,.6666666666666666],width:32,height:32,advance:32},{char:`2`,uv:[.8888888888888888,.5555555555555556,1,.6666666666666666],width:32,height:32,advance:32},{char:`3`,uv:[0,.6666666666666666,.1111111111111111,.7777777777777778],width:32,height:32,advance:32},{char:`4`,uv:[.1111111111111111,.6666666666666666,.2222222222222222,.7777777777777778],width:32,height:32,advance:32},{char:`5`,uv:[.2222222222222222,.6666666666666666,.3333333333333333,.7777777777777778],width:32,height:32,advance:32},{char:`6`,uv:[.3333333333333333,.6666666666666666,.4444444444444444,.7777777777777778],width:32,height:32,advance:32},{char:`7`,uv:[.4444444444444444,.6666666666666666,.5555555555555556,.7777777777777778],width:32,height:32,advance:32},{char:`8`,uv:[.5555555555555556,.6666666666666666,.6666666666666666,.7777777777777778],width:32,height:32,advance:32},{char:`9`,uv:[.6666666666666666,.6666666666666666,.7777777777777778,.7777777777777778],width:32,height:32,advance:32},{char:`0`,uv:[.7777777777777778,.6666666666666666,.8888888888888888,.7777777777777778],width:32,height:32,advance:32},{char:` `,uv:[.8888888888888888,.6666666666666666,1,.7777777777777778],width:32,height:32,advance:32},{char:`!`,uv:[0,.7777777777777778,.1111111111111111,.8888888888888888],width:32,height:32,advance:32},{char:`.`,uv:[.1111111111111111,.7777777777777778,.2222222222222222,.8888888888888888],width:32,height:32,advance:32},{char:`,`,uv:[.2222222222222222,.7777777777777778,.3333333333333333,.8888888888888888],width:32,height:32,advance:32},{char:`:`,uv:[.3333333333333333,.7777777777777778,.4444444444444444,.8888888888888888],width:32,height:32,advance:32},{char:`;`,uv:[.4444444444444444,.7777777777777778,.5555555555555556,.8888888888888888],width:32,height:32,advance:32},{char:`-`,uv:[.5555555555555556,.7777777777777778,.6666666666666666,.8888888888888888],width:32,height:32,advance:32},{char:`+`,uv:[.6666666666666666,.7777777777777778,.7777777777777778,.8888888888888888],width:32,height:32,advance:32},{char:`=`,uv:[.7777777777777778,.7777777777777778,.8888888888888888,.8888888888888888],width:32,height:32,advance:32},{char:`/`,uv:[.8888888888888888,.7777777777777778,1,.8888888888888888],width:32,height:32,advance:32},{char:`\\`,uv:[0,.8888888888888888,.1111111111111111,1],width:32,height:32,advance:32},{char:`?`,uv:[.1111111111111111,.8888888888888888,.2222222222222222,1],width:32,height:32,advance:32}],Oe=class{device;vertexBufferLayout;textPipeline;orthoBuffer;colorUniformBuffer;colorBindGroup;orthoBindGroup;atlasBindGroup;canvasWidth;canvasHeight;shaderModule;constructor(e,t,n){this.device=e,this.canvasWidth=t,this.canvasHeight=n}async init(){let e=await Ee(this.device);this.atlasBindGroup=e.atlasBindGroup,this.shaderModule=this.device.createShaderModule({code:we});let t=this.device.createBindGroupLayout({label:`Ortho (Group 0) Layout`,entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:`uniform`}}]}),n=e.atlasBindGroupLayout,r=this.device.createBindGroupLayout({label:`Color (Group 2) Layout`,entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}]});this.orthoBuffer=this.device.createBuffer({size:64,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,label:`HUD Ortho Matrix Buffer`}),this.orthoBindGroup=this.device.createBindGroup({layout:t,entries:[{binding:0,resource:{buffer:this.orthoBuffer}}]}),this.colorUniformBuffer=this.device.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,label:`HUD Color Uniform Buffer`}),this.colorBindGroup=this.device.createBindGroup({layout:r,entries:[{binding:0,resource:{buffer:this.colorUniformBuffer}}]}),this.vertexBufferLayout={arrayStride:16,stepMode:`vertex`,attributes:[{shaderLocation:0,offset:0,format:`float32x2`},{shaderLocation:1,offset:8,format:`float32x2`}]},this.textPipeline=this.device.createRenderPipeline({layout:this.device.createPipelineLayout({bindGroupLayouts:[t,n,r]}),vertex:{module:this.shaderModule,entryPoint:`vs_main`,buffers:[this.vertexBufferLayout]},primitive:{topology:`triangle-list`},depthStencil:{depthWriteEnabled:!1,depthCompare:`always`,format:`depth24plus-stencil8`},fragment:{module:this.shaderModule,entryPoint:`fs_main`,targets:[{format:navigator.gpu.getPreferredCanvasFormat(),blend:{color:{srcFactor:`src-alpha`,dstFactor:`one-minus-src-alpha`},alpha:{srcFactor:`one`,dstFactor:`one-minus-src-alpha`}}}]}})}updateOrthoMatrix(){let e=E();ne(e,0,this.canvasWidth,this.canvasHeight,0,-1,1),this.device.queue.writeBuffer(this.orthoBuffer,0,e)}update(e,t,n,r){if(t.size==0)return;this.updateOrthoMatrix();let i={label:`HUD Render Pass`,colorAttachments:[{view:n,loadOp:`load`,storeOp:`store`,clearValue:{r:0,g:0,b:0,a:0}}],depthStencilAttachment:{view:r.view,depthLoadOp:`load`,depthStoreOp:`store`,stencilLoadOp:`load`,stencilStoreOp:`store`}},a=e.beginRenderPass(i);a.setPipeline(this.textPipeline),a.setBindGroup(0,this.orthoBindGroup),a.setBindGroup(1,this.atlasBindGroup),a.setBindGroup(2,this.colorBindGroup);for(let[e,n]of t.entries())n.vertexBuffer&&(this.device.queue.writeBuffer(this.colorUniformBuffer,0,n.color),a.setVertexBuffer(0,n.vertexBuffer),a.draw(n.vertexCount));a.end()}},ke=class{device;globalBindGroup;alphaRenderSystem;opaqueRenderSystem;hudRenderSystem;context;depthTextureView;constructor(e,t,n){this.device=e,this.globalBindGroup=t,this.context=n,this.opaqueRenderSystem=new Ce(this.device,this.globalBindGroup),this.alphaRenderSystem=new xe(this.globalBindGroup),this.hudRenderSystem=new Oe(this.device,this.context.canvas.width,this.context.canvas.height);let r=this.device.createTexture({size:[n.canvas.width,n.canvas.height],format:`depth24plus-stencil8`,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT});this.depthTextureView=r.createView()}async init(){await this.hudRenderSystem.init()}update(e,t,n,r){let i=this.context.getCurrentTexture().createView(),a={view:this.depthTextureView},o=this.device.createCommandEncoder();this.opaqueRenderSystem.update(o,e,t,i,a),this.alphaRenderSystem.update(o,e,n,i,a),this.hudRenderSystem.update(o,r,i,a),this.device.queue.submit([o.finish()])}},Ae=class{update(e,t){for(let[n,r]of e.entries()){let r=t.get(n),i=e.get(n),a=t.get(n);if(!i||!a||!r)continue;let o=Math.PI/180*89;a.eulers[0]=Math.max(-o,Math.min(o,a.eulers[0]));let s=E();j(s,s,a.eulers[1]),A(s,s,a.eulers[0]),L(i.right,s[0],s[1],s[2]),L(i.forwards,s[8],s[9],s[10]),z(i.forwards,i.forwards)}}},je=32,Me=4,Ne=class{fontAtlasMap;device;constructor(e){this.device=e,this.fontAtlasMap=new Map,De.forEach(e=>this.fontAtlasMap.set(e.char,e))}update(e){for(let[t,n]of e.entries()){if(!n.changed)continue;let e=n.position[0],r=n.position[1],i=n.fontSize/je,a=[];for(let t of n.text){let n=this.fontAtlasMap.get(t);if(!n)continue;let[o,s,c,l]=n.uv,u=n.width*i,d=n.height*i,f=e,p=r,m=e+u,h=r+d;a.push(f,p,o,s),a.push(f,h,o,l),a.push(m,p,c,s),a.push(f,h,o,l),a.push(m,h,c,l),a.push(m,p,c,s),e+=n.advance*i}let o=new Float32Array(a),s=o.byteLength;(!n.vertexBuffer||s>n.bufferByteSize)&&(n.vertexBuffer&&n.vertexBuffer.destroy(),n.vertexBuffer=this.device.createBuffer({size:s,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST,label:`Text Buffer Entity ${t}`}),n.bufferByteSize=s),this.device.queue.writeBuffer(n.vertexBuffer,0,o),n.vertexCount=a.length/Me,n.changed=!1}}},Pe=class{inputManager;constructor(e){this.inputManager=e}update(e,t,n){this.inputManager.c==J.Up&&(console.log(`F PRESSED UP `),n.isFreeCamActive=!n.isFreeCamActive,n.activeCameraEntityID=n.isFreeCamActive?e:t)}};function Y(e){return e*Math.PI/180}var Fe=class{cast(e,t,n,r,i){let a=-1,o=1/0;for(let[s,c]of r.entries()){let r=n.get(s),l=i.getLocalVertices(c.meshID);if(!r||!l)continue;console.log(`Check Mesh:	`,c.meshID);let u=this.findClosestHitOnMesh(e,t,l,r);u&&u.distance<o&&(o=u.distance,a=s)}return{entityID:a,distance:o}}findClosestHitOnMesh(e,t,n,r){let i=null,a=1/0,o=E();D(o),O(o,o,r.position),A(o,o,Y(r.eulers[0])),j(o,o,Y(r.eulers[1])),M(o,o,Y(r.eulers[2])),k(o,o,r.scale);let s=F(),c=F(),l=F(),u=F(),d=U();for(let r=0;r<n.length;r+=24){L(s,n[r+0],n[r+1],n[r+2]),G(d,s[0],s[1],s[2],1),K(d,d,o),L(c,d[0],d[1],d[2]),L(s,n[r+8+0],n[r+8+1],n[r+8+2]),G(d,s[0],s[1],s[2],1),K(d,d,o),L(l,d[0],d[1],d[2]),L(s,n[r+16+0],n[r+16+1],n[r+16+2]),G(d,s[0],s[1],s[2],1),K(d,d,o),L(u,d[0],d[1],d[2]);let f=this.mollerTrumbore(e,t,c,l,u);f!==null&&f>0&&f<a&&(a=f,i={distance:a})}return i}mollerTrumbore(e,t,n,r,i){let a=F(),o=F();H(a,r,n),H(o,i,n);let s=F();V(s,t,o);let c=B(a,s);if(c<1e-7)return null;let l=F();H(l,e,n);let u=B(l,s);if(u<0||u>c)return null;let d=F();V(d,l,a);let f=B(t,d);if(f<0||u+f>c)return null;let p=B(o,d)*(1/c);return p<0?null:p}},Ie=class{inputManager;meshManager;raycaster;constructor(e,t){this.inputManager=e,this.meshManager=t,this.raycaster=new Fe}update(e,t,n,r){if(!e.isFreeCamActive)e.selectedEntityID=-1;else{if(this.inputManager.primary===J.Down){console.log(`doRaycast`);let i=e.activeCameraEntityID,a=t.get(i),o=n.get(i);if(!a||!o)return;let s=a.position,c=o.forwards;if(e.selectedEntityID=this.raycaster.cast(s,c,t,r,this.meshManager).entityID,console.log(`RESULT`,e.selectedEntityID),e.selectedEntityID==-1)return}if(this.inputManager.shift===J.Held||this.inputManager.shift===J.Down){let r=t.get(e.selectedEntityID),i=n.get(e.activeCameraEntityID);if(!r||!i)return;let a=this.inputManager.consumeMouse(),o=.005,s=i.forwards,c=Math.abs(s[0]),l=Math.abs(s[1]),u=Math.abs(s[2]),d=0,f=0,p=0,m=a.x*o,h=-a.y*o;if(u>=c&&u>=l)d=m*(s[2]>0?-1:1),f=h;else if(c>=l&&c>u)p=m*(s[0]>0?1:-1),f=h;else{let e=s[1]>0?1:-1;d=m,p=h*e}r.position[0]+=d,r.position[1]+=f,r.position[2]+=p;let g=r.position;console.log(`Pos: X=${g[0].toFixed(3)}, Y=${g[1].toFixed(3)}, Z=${g[2].toFixed(3)}`)}}}},Le=class{inputManager;constructor(e){this.inputManager=e}update(e,t,n,r,i){if(!r.isFreeCamActive)for(let[r,a]of e.entries()){let e=t.get(r);if(!e)continue;a.fishing||((this.inputManager.a==J.Down||this.inputManager.a==J.Held)&&(e.position[0]-=a.playerSpeed*i),(this.inputManager.d==J.Down||this.inputManager.d==J.Held)&&(e.position[0]+=a.playerSpeed*i)),this.inputManager.f==J.Down&&(a.fishing=!a.fishing);let o=n.get(r);o&&(o.currentAnimation=a.fishing?`fishing`:`idle`)}}},Re=class{update(e,t,n){for(let[r,i]of e){let e=t.get(r);if(!e)continue;i.timeSinceUpdate+=n;let a=i.animations.get(i.currentAnimation);i.timeSinceUpdate>a[i.currentStep].time&&(i.currentStep=(i.currentStep+1)%a.length,i.timeSinceUpdate=0),e.material.setAnimationData(a[i.currentStep].uv)}}},X=class{position;eulers;scale;constructor(e=F(),t=F(),n=I(1,1,1)){this.position=e,this.eulers=t,this.scale=n}},Z=class{material;meshVAO;vertexCount;indexed;indexBuffer;indexCount;constructor(e,t,n,r=!1,i=null,a=0){this.material=e,this.meshVAO=t,this.vertexCount=n,this.indexed=r,this.indexBuffer=i,this.indexCount=a}},ze=class{right;up;forwards;fov;near;far;aspect;constructor(e={}){this.right=e.right??I(1,0,0),this.up=e.up??I(0,1,0),this.forwards=e.forwards??I(0,0,-1),this.fov=e.fov??Math.PI/4,this.near=e.near??.1,this.far=e.far??100,this.aspect=e.aspect??16/9}},Be=class{speed;mouseSpeed;constructor(e=10,t=.2){this.speed=e,this.mouseSpeed=t}},Ve=class{text;position;fontAtlasID;color;fontSize;changed;vertexBuffer;vertexCount=0;bufferByteSize=0;constructor(e,t,n,r=W(1,0,0,1),i=20,a=!0){this.text=e,this.position=t,this.fontAtlasID=n,this.color=r,this.fontSize=i,this.changed=a}},He=class{meshStore;device;constructor(e){this.meshStore=new Map,this.device=e}getMesh(e){return this.meshStore.get(e)}createQuad(e=`quad`){let t=new Float32Array([-.5,0,-.5,0,1,0,0,1,-.5,0,.5,0,1,0,0,0,.5,0,-.5,0,1,0,1,1,-.5,0,.5,0,1,0,0,0,.5,0,.5,0,1,0,1,0,.5,0,-.5,0,1,0,1,1]),n=t.length/8,r=this.device.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0,label:e});new Float32Array(r.getMappedRange()).set(t),r.unmap();let i=[{materialName:`PLACEHOLDER`,startIndex:0,count:n}];this.meshStore.set(e,{id:e,vertexBuffer:r,vertexCount:n,drawGroups:i,localVertices:t})}createCustom(e,t,n=null){let r=t.length/8,i=this.device.createBuffer({size:t.byteLength,usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST,mappedAtCreation:!0,label:e});new Float32Array(i.getMappedRange()).set(t),i.unmap();let a={id:e,vertexBuffer:i,vertexCount:r,drawGroups:[{materialName:`PLACEHOLDER`,startIndex:0,count:r}],localVertices:t};if(n){let t=this.device.createBuffer({size:n.byteLength,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.INDEX|GPUBufferUsage.COPY_SRC,mappedAtCreation:!0,label:`${e} index`});new Uint32Array(t.getMappedRange()).set(n),t.unmap(),a.indexed=!0,a.indexCount=n.length,a.indexBuffer=t}this.meshStore.set(e,a)}getLocalVertices(e){return this.meshStore.get(e)?.localVertices}},Q=class{meshID;constructor(e){this.meshID=e}},$=class{playerSpeed;fishing;constructor(e=1,t=!1){this.playerSpeed=e,this.fishing=t}};function Ue(){let e=new Map,t=q(46,17),n=[];n.push({id:0,time:500,uv:q(0,0)}),n.push({id:1,time:500,uv:q(1/3,0)}),n.push({id:2,time:500,uv:q(2/3,0)}),n.push({id:3,time:500,uv:q(1/3,0)});let r=[];return r.push({id:0,time:500,uv:q(0,.5)}),r.push({id:1,time:500,uv:q(1/3,.5)}),r.push({id:2,time:500,uv:q(2/3,.5)}),r.push({id:3,time:500,uv:q(1/3,.5)}),e.set(`idle`,n),e.set(`fishing`,r),[t,e]}var We=class{animations;currentAnimation;currentStep;timeSinceUpdate;constructor(e,t,n=0){this.animations=e,this.currentStep=n,this.currentAnimation=t,this.timeSinceUpdate=0}},Ge=new URL(`../assets/playermap.tU0FAbbg.png`,import.meta.url).href,Ke=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAkAAAAFECAYAAADP44G9AAAAAXNSR0IArs4c6QAAB1xJREFUeJzt3bFuFFcYgNHZ5WKQqNJRRJFS8B55npTJ66TMW1FEQhR0qVDA4J1UkRCKjQ3emWu+czpLa++/M5rV5zuzs4dffv1zXQAAQo57DwAAsDUBBADkCCAAIEcAAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA5Yz2ue88AALCpcTgd9p4BAGBTVoAAgBzXAAEAOQIIAMgRQABAjgACAHIEEACQMx4dfAweAGgZV6uPwQMALVaAAIAc1wABADkCCADIGQenwACAmHE8nfaeAQBgU06BAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEEAOSMx+6DCADEjMuTb4MHAFrGxdESEADQ4hogACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA54/HRd4EBAC3jw8l3gQEALVaAAIAc1wABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5IyLVQMBAC3j8nDaewYAgE1ZAQIActQPAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOePx8WrvGQAANjU+nB7tPQMAwKasAAEAOa4BAgByBBAAkCOAAIAcAQQA5IyxrHvPAACwKStAAECOAAIAcgQQAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAznhyPO09AwDApsb7k0UgAKDFChAAkGP5BwDIEUAAQI4AAgByBBAAkCOAAIAcAQQA5Ix1Oew9Q5j+nIfbQczBMTEPx8QcHBPnMmxcWBbHAXzOMcH3bRzXq71nAADYlMQHAHLGctRAAECL+gEAcsZycqU/ANBiBQgAyBFAAEDOuDi6ESIA0DIuT+veMwAAbMoKEACQ4xogACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgZT9arvWcAANjUeH94tPcMAACbsgIEAORYAQIAclwEDQDkOAUGAOQ4BQYA5FgBAgByXAMEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEEAOQIIAAgRwABADkCCADIEUAAQI4AAgByBBAAkCOAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADkCCAAIEcAAQA5AggAyBFAAECOAAIAcgQQAJAjgACAHAEE9+ivN2+WZVmWl69fLS9fv9p5GgCuI4Dgnv0XQcsihABmNfYeAGb2acz8/Pz5F38G4GE4/P7bH+veQ8CMPo2bL/n48fJWj3vx409fOw4A98gpMLjGXVZ0xrj44mPED8A8BBDc4L4iSPwAzGXcZZkfuNl1EeQ4A5iLFSAAIGccnv1wp19YL9/d6nGHi6df9Xv34fPnvsm3znWX59rblvtgWebcNltvgy3MuJ2/1kPfPw9pX9y0rf/vdcy6bx7SNv8Ws27/u5ppf4317d9n+cPrh3/O8ndne+49X+fsbJtt2M7z+F72xUN6HQ9pVubaX3deAQJudu7/1Gb6DwpmM+tKieN2Pq4Bgnt2zjc6b6JwsxmPkRlnwp2g4Sy84cF+HH/chhUgACBnrO/e7j0DAMCmxuHps71nAADYlFNgAECOAAIAcgQQAJAjgACAHAEEAOSMWW8bDgBwLsMdMwGAGqfAAIAcAQQA5AggACBHAAEAOQIIAMgRQABAjgACAHIEEACQI4AAgBwBBADk/Au06aWpRi/gEAAAAABJRU5ErkJggg==`,qe=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAkAAAAFECAYAAADP44G9AAAAAXNSR0IArs4c6QAAA+dJREFUeJzt3dFtgzAUBVBGySCIKbJEd+gkHaML3v5VaaVWhBiewecMgG4IxvjZhmkCAAAAAAAAAAAAAAAAABheklt1BhiBtgYnpxEDwKCSvFdnAAAAGklyr87AeqqyAAAA9CfJUp0BgGtSEW0gybzDMW+tjwkAPdHX0ZyLCgAAAAAA2MYsA7xIIwIAyiX5qM4AAAAAAAAAANCJK6/tvPJvA+BkdEq05Hq6MH8uAAAAAAAAAAAAAAAwPBssAAA2SvJWnWGaPNABAAAA1FKdAQDYIMlcnQGAAxg1AwAAAJxRkqU6AwAAAAAAAOUsBgYAAAA4wqtVGFUceuKdMsAQdL61nH9gLfcL4BKMtAE4Ow/mPKWXr0QDABwiyWd1BgAAAAAAAADYgQWkAAAAAADflEwBxqYfeI7zBQAAAAAAAMBRzFEDAAAAALDOiB9cTnKvzgAAAHWSLNUZAAAAgF/22AhicwkAAAAAAAAAAADAiVkMCgAA8MAgCQAAAPhJtQAAAAAAAAAAAAAAAAAA6JitkAAAwBAMfuB6tGsAgD8kmaszAAAAAAAAAAAAAAAAAMCDJEt1BgAAAICxeYsjAAAAMARFEAAAAAAA4B+mEgCgEZ0qQEfclAEAAAAAAADokOlsAAAAAAAAAAAAAAAAAAAAAABoy7t9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDtvgARc8fTmAIPUwAAAABJRU5ErkJggg==`,Je=new URL(`../assets/3.CntZNeDc.png`,import.meta.url).href,Ye=new URL(`../assets/4.T3tb0TQK.png`,import.meta.url).href,Xe=`
// WGSL Shader Code
struct MaterialConstants {
    kdColor: vec4f,
    ksColor: vec4f,
    kaColor: vec4f,
    nsValue: f32,
    dValue: f32,
    illumModel: f32,
    scrollSpeed: f32,
    parallaxFactor: f32,
    numSpritesX: f32,
    numSpritesY: f32,
    PADDING1: f32,
    uvOffset: vec2f,
    PADDING2: f32,
    PADDING3: f32,
};

struct Uniforms {
    viewProjectionMatrix: mat4x4<f32>,
    cameraPosition: vec4f,
    time: f32,
    PADDING: f32,
    PADDING1: f32,
    PADDING2: f32,
};

@group(0) @binding(0) var<uniform> uniforms : Uniforms;
@group(1) @binding(0) var<uniform> materialUniforms : MaterialConstants; 
@group(2) @binding(0) var textureData: texture_2d<f32>; 
@group(2) @binding(1) var textureSampler: sampler;


struct VertexInput {
    @location(0) position: vec4f,
    @location(1) normal: vec4f,
    @location(2) uv: vec2f,
    @location(4) modelMatrix_0: vec4f,
    @location(5) modelMatrix_1: vec4f,
    @location(6) modelMatrix_2: vec4f,
    @location(7) modelMatrix_3: vec4f,
};

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) lighting_intensity: f32,
};

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    let modelMatrix = mat4x4<f32>(
        input.modelMatrix_0,
        input.modelMatrix_1,
        input.modelMatrix_2,
        input.modelMatrix_3
    );

    output.position = uniforms.viewProjectionMatrix * modelMatrix * input.position;
    // inverse v 
    output.uv = vec2f(input.uv.x / materialUniforms.numSpritesX, ((1 - input.uv.y) / materialUniforms.numSpritesY));

    return output;
}

     @fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    var texcolor = textureSample(textureData, textureSampler, materialUniforms.uvOffset + input.uv);
    return texcolor;
}
`,Ze=`
// WGSL Shader Code
struct MaterialConstants {
    kdColor: vec4f,
    ksColor: vec4f,
    kaColor: vec4f,
    nsValue: f32,
    dValue: f32,
    illumModel: f32,
    scrollSpeed: f32,
    parallaxFactor: f32,
    numSpritesX: f32,
    numSpritesY: f32,
    PADDING1: f32,
    uvOffset: vec2f,
    PADDING2: f32,
    PADDING3: f32,
};

struct Uniforms {
    viewProjectionMatrix: mat4x4<f32>,
    cameraPosition: vec4f,
    time: f32,
    boatX: f32,
    boatY: f32,
    boatZ: f32,
};

@group(0) @binding(0) var<uniform> uniforms : Uniforms;
@group(1) @binding(0) var<uniform> materialUniforms : MaterialConstants; 
@group(2) @binding(0) var textureData: texture_2d<f32>; 
@group(2) @binding(1) var textureSampler: sampler;



struct VertexInput {
    @location(0) position: vec4f,
    @location(1) normal: vec4f,
    @location(2) uv: vec2f,
    @location(4) modelMatrix_0: vec4f,
    @location(5) modelMatrix_1: vec4f,
    @location(6) modelMatrix_2: vec4f,
    @location(7) modelMatrix_3: vec4f,
};

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) lighting_intensity: f32,
};


@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    let modelMatrix = mat4x4<f32>(
        input.modelMatrix_0,
        input.modelMatrix_1,
        input.modelMatrix_2,
        input.modelMatrix_3
    );

    // ####### waves #########
    var px = uniforms.boatX;
    var pz = uniforms.boatZ;
    let worldPos = (modelMatrix * input.position).xyz;
    let baseNormal = input.normal.xyz;

    let boatWorld = (modelMatrix * vec4(uniforms.boatX, uniforms.boatY, uniforms.boatZ, 1.0)).xyz;

    // px = boatWorld.x;
    // pz = boatWorld.z;

    // ####### wave 1 #########
    let amplitude1 = 0.3f;
    let f1 = 0.5f;
    let speed1 = -1.0f ;

    let time_term1 = f1 * (px - speed1 * uniforms.time);
    var offset_y1 = amplitude1 * sin(time_term1);

    // ####### wave 2 #########
    let amplitude2 = 0.1f;
    let f2 = 1f;
    let speed2 = 0.3f ;

    let time_term2 = (f2 * (pz - speed2 * uniforms.time));
    let offset_y2 = amplitude2 * (sin(time_term2));

    // ####### wave 3 #########
    let amplitude3 = 0.1f;
    let f3 = 2f;
    let speed3 = -0.5f ;

    let time_term3 = f3 * (pz + px - speed3 * uniforms.time);
    let offset_y3 = amplitude3 * (sin(time_term3));

    // ### combine waves ###
    var total_offset_y = offset_y1 + offset_y2 + offset_y3;
    //total_offset_y = offset_y3;


    let slopeX = (amplitude1 * f1 * cos(time_term1));

    // ######### pitch ###########


    var rotation = atan(slopeX * -0.5);

    let rotationY = mat4x4<f32>(
        vec4f(cos(rotation), 0.0, sin(rotation), 0.0),
        vec4f(0.0, 1.0, 0.0, 0.0),
        vec4f(-sin(rotation), 0.0, cos(rotation), 0.0),
        vec4f(0.0, 0.0, 0.0, 1.0)
    );


    var rotatedLocalPos = (rotationY * input.position).xyz;
    let finalWorldPos = (modelMatrix * vec4f(rotatedLocalPos, 1.0)).xyz;
    let animatedWorldPos = finalWorldPos + vec3f(0.0, total_offset_y, 0.0);


    // ### combine waves ###
    output.position = uniforms.viewProjectionMatrix * vec4(animatedWorldPos, 1.0);
    output.uv = vec2f(input.uv.x / materialUniforms.numSpritesX, ((1 - input.uv.y) / materialUniforms.numSpritesY));

    return output;
} 




     @fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    var texcolor = textureSample(textureData, textureSampler, materialUniforms.uvOffset + input.uv);
    return texcolor;
}
`,Qe=`
// WGSL Shader Code
struct MaterialConstants {
    kdColor: vec4f,
    ksColor: vec4f,
    kaColor: vec4f,
    nsValue: f32,
    dValue: f32,
    illumModel: f32,
    scrollSpeed: f32,
    parallaxFactor: f32,
    PADDING1: f32,
    PADDING2: f32,
    PADDING3: f32
};

struct Uniforms {
    viewProjectionMatrix: mat4x4<f32>,
    cameraPosition: vec4f,
    time: f32,
    PADDING1: f32,
    PADDING2: f32,
    PADDING3: f32
};

@group(0) @binding(0) var<uniform> uniforms : Uniforms;
@group(1) @binding(0) var<uniform> materialUniforms : MaterialConstants; 
@group(2) @binding(0) var textureData: texture_2d<f32>; 
@group(2) @binding(1) var textureSampler: sampler;

struct VertexInput {
    @location(0) position: vec4f,
    @location(1) normal: vec4f,
    @location(2) uv: vec2f,
    @location(4) modelMatrix_0: vec4f,
    @location(5) modelMatrix_1: vec4f,
    @location(6) modelMatrix_2: vec4f,
    @location(7) modelMatrix_3: vec4f,
};

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) lighting_intensity: f32,
};

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    let modelMatrix = mat4x4<f32>(
        input.modelMatrix_0,
        input.modelMatrix_1,
        input.modelMatrix_2,
        input.modelMatrix_3
    );

    output.position = uniforms.viewProjectionMatrix * modelMatrix * input.position;

    let scroll = (uniforms.time / 30) * materialUniforms.parallaxFactor + (uniforms.cameraPosition.x / 10 * materialUniforms.parallaxFactor);
    output.uv = vec2f(input.uv.x + scroll, 1 - input.uv.y);

    return output;
}

     @fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {
    var texcolor = textureSample(textureData, textureSampler, input.uv);
    return texcolor;
}
`,$e=`
// WGSL Shader Code
struct MaterialConstants {
    kdColor: vec4f,
    ksColor: vec4f,
    kaColor: vec4f,
    nsValue: f32,
    dValue: f32,
    illumModel: f32,
    scrollSpeed: f32,
    parallaxFactor: f32,
    PADDING1: f32,
    PADDING2: f32,
    PADDING3: f32
};

struct Uniforms {
    viewProjectionMatrix: mat4x4<f32>,
    cameraPosition: vec4f,
    time: f32,
    PADDING1: f32,
    PADDING2: f32,
    PADDING3: f32
};

@group(0) @binding(0) var<uniform> uniforms : Uniforms;
@group(1) @binding(0) var<uniform> materialUniforms : MaterialConstants; 
@group(2) @binding(0) var textureData: texture_2d<f32>; 
@group(2) @binding(1) var textureSampler: sampler;
        
struct VertexInput {
    @location(0) position: vec4f,
    @location(1) normal: vec4f,
    @location(2) uv: vec2f,
    @location(4) modelMatrix_0: vec4f,
    @location(5) modelMatrix_1: vec4f,
    @location(6) modelMatrix_2: vec4f,
    @location(7) modelMatrix_3: vec4f,
};

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) lighting_intensity: f32,
};

@vertex
fn vs_main(input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    let modelMatrix = mat4x4<f32>(
        input.modelMatrix_0,
        input.modelMatrix_1,
        input.modelMatrix_2,
        input.modelMatrix_3
    );

    let lightDirection: vec3f = normalize(vec3f(0.5, -0.5, -1.0));
    output.position = uniforms.viewProjectionMatrix * modelMatrix * input.position;
    // inverse v 
    output.uv = vec2f(input.uv.x, 1 - input.uv.y);
    let worldNormal = normalize((modelMatrix * input.normal).xyz);
    let L: vec3f = -lightDirection;
    let diffuseIntensity = max(dot(worldNormal, L), 0.5);

    output.lighting_intensity = diffuseIntensity;

    return output;
} 

     @fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {

    // return vec4f(materialUniforms.kdColor, 1.0);
    let mat = materialUniforms.kdColor;

    return vec4f(mat.xyz, 1.0);
}
`,et=`// WGSL Shader Code

struct MaterialConstants {
    kdColor: vec4f,
    ksColor: vec4f,
    kaColor: vec4f,
    nsValue: f32,
    dValue: f32,
    illumModel: f32,
    scrollSpeed: f32,
    parallaxFactor: f32,
    PADDING1: f32,
    PADDING2: f32,
    PADDING3: f32
};

struct Uniforms {
    viewProjectionMatrix: mat4x4<f32>,
    cameraPosition: vec4f,
    time: f32,
    PADDING1: f32,
    PADDING2: f32,
    PADDING3: f32
};

@group(0) @binding(0) var<uniform> uniforms : Uniforms;
@group(1) @binding(0) var<uniform> materialUniforms : MaterialConstants; 
@group(2) @binding(0) var textureData: texture_2d<f32>; 
@group(2) @binding(1) var textureSampler: sampler;
        
struct VertexInput {
    @location(0) position: vec4f,
    @location(1) normal: vec4f,
    @location(2) uv: vec2f,
    @location(4) modelMatrix_0: vec4f,
    @location(5) modelMatrix_1: vec4f,
    @location(6) modelMatrix_2: vec4f,
    @location(7) modelMatrix_3: vec4f,
};

struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(2) worldPos: vec3f,
    @location(3) @interpolate(flat) worldNormal: vec3f,
    @location(4) @interpolate(flat) yposFlat: f32,
    @location(5)  ypos: f32,
};

@vertex
fn vs_main(@builtin(vertex_index) vertex_idx: u32, input: VertexInput) -> VertexOutput {
    var output: VertexOutput;
    let modelMatrix = mat4x4<f32>(
        input.modelMatrix_0,
        input.modelMatrix_1,
        input.modelMatrix_2,
        input.modelMatrix_3
    );

    // ####### waves #########
    var px = input.position.x;
    var pz = input.position.z;
    let worldPos = (modelMatrix * input.position).xyz;
    let baseNormal = input.normal.xyz;

    //
    px = worldPos.x;
    pz = worldPos.z;

    // ####### wave 1 #########
    let amplitude1 = 0.3f;
    let f1 = 0.5f;
    let speed1 = -1.0f ;

    let time_term1 = f1 * (px - speed1 * uniforms.time);
    var offset_y1 = amplitude1 * sin(time_term1);

    // ####### wave 2 #########
    let amplitude2 = 0.1f;
    let f2 = 1f;
    let speed2 = 0.3f ;

    let time_term2 = (f2 * (pz - speed2 * uniforms.time));
    let offset_y2 = amplitude2 * (sin(time_term2));

    // ####### wave 3 #########
    let amplitude3 = 0.1f;
    let f3 = 2f;
    let speed3 = -0.5f ;

    let time_term3 = f3 * (pz + px - speed3 * uniforms.time);
    let offset_y3 = amplitude3 * (sin(time_term3));

    // ### combine waves ###
    var total_offset_y = offset_y1 + offset_y2 + offset_y3;
    //total_offset_y = offset_y3;

    let animatedWorldPos = worldPos + vec3f(0, total_offset_y, 0);


    let worldNormal = normalize((modelMatrix * vec4f(1, 0, 1, 0)).xyz);

    output.position = uniforms.viewProjectionMatrix * vec4(animatedWorldPos, 1.0);
    output.worldPos = animatedWorldPos;
    output.worldNormal = worldNormal;
    output.uv = vec2f(input.uv.x, 1.0 - input.uv.y);
    output.ypos = total_offset_y;
    output.yposFlat = total_offset_y;

    return output;
} 

     @fragment
fn fs_main(input: VertexOutput) -> @location(0) vec4f {

    let N: vec3f = normalize(input.worldNormal);
    let L: vec3f = normalize(-vec3f(0.5, input.yposFlat, 0.5));
    var diffuseIntensity = max(dot(N, L), 0.0) ;
    var ambient: f32 = 0.8;

    var totalIntensity = ambient + diffuseIntensity * 0.2;
    totalIntensity = ambient;

    if (input.yposFlat) < 0 {
        totalIntensity = ambient;
        totalIntensity = (totalIntensity) + (totalIntensity * input.yposFlat * 0.5);
    }

    if (input.yposFlat) > 0 {
        totalIntensity = ambient;
        totalIntensity = (totalIntensity) + (totalIntensity * input.yposFlat);
    }

    if (input.yposFlat) > 0.25 {
        totalIntensity = ambient * 1.2;
        totalIntensity = (totalIntensity) + (totalIntensity * input.ypos);
    }


    var finalColor = materialUniforms.kdColor * totalIntensity ;
    //finalColor = vec4(input.worldNormal.xyz, 1.0);

    return vec4f(finalColor.xyz, 1.0);
}
`,tt=class{canvas;device;context;format;GLOBAL_UNIFORM_ARRAY_SIZE=24;GLOBAL_UNIFORM_BUFFER_SIZE=96;waterColor=I(.325,.396,.584);globalUniformBuffer;frameGroupLayout;globalBindGroup;projectionMatrix;viewMatrix;materialManager;meshManager;entityManager;inputManager;subdivider;gameState;lastTime=0;matrixUpdateSystem;renderSystem;cameraSystem;textMeshGeneratorSystem;playerSystem;spriteSystem;freeCamSystem;toggleFreeCamSystem;positionManipulationSystem;camera;player;debugCam;textTL;constructor(e){this.canvas=e,this.entityManager=new ue,this.inputManager=new he(this.canvas),this.gameState=new de,this.canvas.onclick=()=>{this.canvas.requestPointerLock()}}async startApp(){await this.initialize()&&requestAnimationFrame(this.run)}async initialize(){return await this.setupDevice(),await this.makeBindGroupLayouts(),await this.createAssets(),await this.makeBindGroups(),await this.initECS(),!0}async setupDevice(){if(!navigator.gpu){console.error(`WebGPU ist not Supported!`);return}let e=await navigator.gpu.requestAdapter();this.device=await e?.requestDevice(),this.context=this.canvas.getContext(`webgpu`),this.format=navigator.gpu.getPreferredCanvasFormat(),this.context.configure({device:this.device,format:this.format,alphaMode:`opaque`})}async makeBindGroupLayouts(){this.frameGroupLayout=this.device.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:`uniform`}}],label:`FrameGroupLayout`})}async createAssets(){this.meshManager=new He(this.device),this.meshManager.createQuad(),this.subdivider=new _e(this.device);let e=new Float32Array([-.5,0,-.5,0,1,0,0,1,-.5,0,.5,0,1,0,0,0,.5,0,.5,0,1,0,1,0,.5,0,-.5,0,1,0,1,1]),[t,n]=await this.subdivider.subdivide(e);this.meshManager.createCustom(`quadtes`,t,n),this.materialManager=new me(this.device,this.frameGroupLayout),await this.materialManager.createPipeline({shaderID:`textured`,shaderCode:Xe,useTexture:!0}),await this.materialManager.createPipeline({shaderID:`texturedAlpha`,shaderCode:Xe,doAlpha:!0,useTexture:!0}),await this.materialManager.createPipeline({shaderID:`player`,shaderCode:Ze,doAlpha:!0,useTexture:!0}),await this.materialManager.createPipeline({shaderID:`untextured`,shaderCode:$e}),await this.materialManager.createPipeline({shaderID:`scrollingTexture`,shaderCode:Qe,doAlpha:!0,useTexture:!0}),await this.materialManager.createPipeline({shaderID:`waterSurface`,shaderCode:et,topology:`triangle-list`}),await this.materialManager.createMaterial(`uiText`,{name:`uiText`,kd:I(1,1,1)},`untextured`),await this.materialManager.createMaterial(`solid_red`,{name:`solid_red`,kd:I(1,0,0)},`untextured`),await this.materialManager.createMaterial(`floor`,{name:`floor`,kd:this.waterColor},`waterSurface`),await this.materialManager.createMaterial(`player`,{name:`player`,kd:F(),map_kd:Ge,spriteSheetDimension:q(3,2)},`player`),await this.materialManager.createMaterial(`bg_water`,{name:`bg_water`,kd:F(),map_kd:Ke,scrollSpeed:10,parallaxFactor:.1},`scrollingTexture`),await this.materialManager.createMaterial(`bg_stars`,{name:`bg_stars`,kd:F(),map_kd:qe,scrollSpeed:10,parallaxFactor:.01},`scrollingTexture`),await this.materialManager.createMaterial(`bg_clouds_1`,{name:`bg_clouds_1`,kd:F(),map_kd:Je,scrollSpeed:10,parallaxFactor:.1},`scrollingTexture`),await this.materialManager.createMaterial(`bg_clouds_2`,{name:`bg_clouds_2`,kd:F(),map_kd:Ye,scrollSpeed:10,parallaxFactor:.15},`scrollingTexture`),this.globalUniformBuffer=this.device.createBuffer({size:this.GLOBAL_UNIFORM_BUFFER_SIZE,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,label:`Global Uniform Buffer`})}async makeBindGroups(){this.globalBindGroup=this.device.createBindGroup({layout:this.frameGroupLayout,entries:[{binding:0,resource:{buffer:this.globalUniformBuffer}}],label:`GlobalUniforms`})}async initECS(){this.matrixUpdateSystem=new be(this.device),this.renderSystem=new ke(this.device,this.globalBindGroup,this.context),await this.renderSystem.init(),this.freeCamSystem=new ve(this.inputManager),this.toggleFreeCamSystem=new Pe(this.inputManager),this.positionManipulationSystem=new Ie(this.inputManager,this.meshManager),this.cameraSystem=new Ae,this.playerSystem=new Le(this.inputManager),this.spriteSystem=new Re,this.textMeshGeneratorSystem=new Ne(this.device),await this.createEntities()}async createEntities(){let e=this.canvas.width/this.canvas.height;this.camera=this.entityManager.createEntity(),this.entityManager.addComponent(this.camera,new ze({aspect:e})),this.entityManager.addComponent(this.camera,new X(I(0,1,0))),this.entityManager.addComponent(this.camera,new $(5)),this.gameState.activeCameraEntityID=this.camera,this.debugCam=this.entityManager.createEntity(),this.entityManager.addComponent(this.debugCam,new ze({aspect:e})),this.entityManager.addComponent(this.debugCam,new X(I(0,1,0))),this.entityManager.addComponent(this.debugCam,new Be(5));let t=this.entityManager.createEntity(),n=this.meshManager.getMesh(`quadtes`);this.entityManager.addComponent(t,new X(I(0,-3,-8),I(0,0,0),I(50,1,50))),this.entityManager.addComponent(t,new Q(n.id)),this.entityManager.addComponent(t,new Z(this.materialManager.getMaterial(`floor`),n.vertexBuffer,n.vertexCount,!0,n.indexBuffer,n.indexCount)),this.player=this.entityManager.createEntity();let r=this.meshManager.getMesh(`quad`),i=this.materialManager.getMaterial(`player`),a=Ue();this.entityManager.addComponent(this.player,new $(5)),this.entityManager.addComponent(this.player,new X(I(0,-2.5,-15),I(90,0,0),I(a[0][0]/a[0][1],1,1))),this.entityManager.addComponent(this.player,new Q(r.id)),this.entityManager.addComponent(this.player,new Z(i,r.vertexBuffer,r.vertexCount)),this.entityManager.addComponent(this.player,new We(a[1],`idle`));let o=this.materialManager.getMaterial(`bg_water`),s=this.materialManager.getMaterial(`bg_clouds_1`),c=this.materialManager.getMaterial(`bg_clouds_2`),l=this.materialManager.getMaterial(`bg_stars`),u=I(o.texture.width/o.texture.height,1,1);se(u,u,18);let d=[0,5],f=this.meshManager.getMesh(`quad`),p=this.entityManager.createEntity(),m=this.entityManager.createEntity(),h=this.entityManager.createEntity(),g=this.entityManager.createEntity();this.entityManager.addComponent(p,new X(I(...d,-20),I(90,0,0),u)),this.entityManager.addComponent(p,new Q(f.id)),this.entityManager.addComponent(p,new Z(o,f.vertexBuffer,f.vertexCount)),this.entityManager.addComponent(g,new X(I(...d,-19.9),I(90,0,0),u)),this.entityManager.addComponent(g,new Q(f.id)),this.entityManager.addComponent(g,new Z(l,f.vertexBuffer,f.vertexCount)),this.entityManager.addComponent(m,new X(I(...d,-19.8),I(90,0,0),u)),this.entityManager.addComponent(m,new Q(f.id)),this.entityManager.addComponent(m,new Z(s,f.vertexBuffer,f.vertexCount)),this.entityManager.addComponent(h,new X(I(...d,-19.7),I(90,0,0),u)),this.entityManager.addComponent(h,new Q(f.id)),this.entityManager.addComponent(h,new Z(c,f.vertexBuffer,f.vertexCount)),this.entityManager.addComponent(p,new $(5)),this.entityManager.addComponent(g,new $(5)),this.entityManager.addComponent(m,new $(5)),this.entityManager.addComponent(h,new $(5)),this.textTL=this.entityManager.createEntity(),this.entityManager.addComponent(this.textTL,new Ve(`Hello World`,q(0,0),`myatas`))}run=e=>{let t=e/1e3,n=t-this.lastTime;this.lastTime=t;let r=this.entityManager.getComponents(X),i=this.entityManager.getComponents(Z),a=this.entityManager.getComponents(ze),o=this.entityManager.getComponents(Be),s=this.entityManager.getComponents(Ve),c=this.entityManager.getComponents(Q),l=this.entityManager.getComponents($),u=this.entityManager.getComponents(We),d=r.get(this.camera),f=r.get(this.player);this.positionManipulationSystem.update(this.gameState,r,a,c),this.toggleFreeCamSystem.update(this.debugCam,this.camera,this.gameState),this.freeCamSystem.update(o,a,r,this.gameState,n),this.cameraSystem.update(a,r),this.playerSystem.update(l,r,u,this.gameState,n),this.spriteSystem.update(u,i,n*1e3);let p=a.get(this.gameState.activeCameraEntityID),m=r.get(this.gameState.activeCameraEntityID),h=s.get(this.textTL);h.text=`x/z/y=`+Math.round(m.position[0]*10)/10+` `+Math.round(m.position[1]*10)/10+` `+Math.round(m.position[2]*10)/10,h.changed=!0,this.textMeshGeneratorSystem.update(s),this.projectionMatrix=E(),P(this.projectionMatrix,p.fov,p.aspect,p.near,p.far);let g=F();ae(g,m.position,p.forwards),this.viewMatrix=E(),re(this.viewMatrix,m.position,g,I(0,1,0));let _=E();ee(_,this.projectionMatrix,this.viewMatrix);let v=new Float32Array(this.GLOBAL_UNIFORM_ARRAY_SIZE);v.set(_,0),v[16]=d.position[0],v[17]=d.position[1],v[18]=d.position[2],v[19]=0,v[20]=t,v[21]=f.position[0],v[22]=f.position[1],v[23]=f.position[2],console.log(`Player: ${f.position[0]} ${f.position[1]} ${f.position[2]} `),this.device.queue.writeBuffer(this.globalUniformBuffer,0,v);let{buffer:y,opaqueBatches:b,transparentBatches:x}=this.matrixUpdateSystem.update(r,i,m.position);this.renderSystem.update(y,b,x,s),this.inputManager.updateInputs(),requestAnimationFrame(this.run)}},nt=new URL(`../assets/banner.m8n6tcpk.png`,import.meta.url).href,rt=new URL(`../assets/example.DMeuDq7C.gif`,import.meta.url).href,it=new URL(`../assets/extreme_detail_water.sa962jil.png`,import.meta.url).href,at=new URL(`../assets/high_detail_water.KLaHM8Mb.png`,import.meta.url).href,ot=new URL(`../assets/low_detail_water.DqIP8cW3.png`,import.meta.url).href,st=new URL(`../assets/gpu-workgroup-dispatch (Custom).BUjvwpbK.png`,import.meta.url).href,ct=new URL(`../assets/gpu-workgroup.2PNHuzOp.png`,import.meta.url).href,lt=new URL(`../assets/renderpipeline.2WC3h3Wn.png`,import.meta.url).href,ut=e({default:()=>mt}),dt=n(`<h2 class="text-center svelte-sk2pjj">WebGPU is not available or enabled in your browser, no demo today :(</h2>`),ft=n(`<h2 class="svelte-sk2pjj">Playable Demo</h2> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><b>Note:</b> The water plane is just placed in the world and not
          moved, thats why its possible to swim off the edge. This problem could
          be fixed by just moving the water with the boat and using an x-offset
          while calculating the waves y-offset in the fragment shader. <br/> This would result in the water being "stuck" to the boat, always being
          in the viewing frustum thus apearing to be endless.</p></blockquote> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><b>Also Note:</b> You have to click into the canvas to control the boat.
          The canvas will request a pointerlock to ensure you can move normally in
          freecam. To get you cursor back just press escape.</p></blockquote> <canvas id="gfx-main" tabindex="0" width="1920" height="1080" style="aspect-ratio: 16/9; width: 100%;"></canvas>`,1),pt=n(`<main class="flex justify-center w-full"><div class="p-8 space-y-10 w-full"><div class="space-y-10"><img/> <h1 class="text-4xl font-bold text-center mb-8 svelte-sk2pjj">WebGPU</h1> <div style="text-align: center; display: block; margin-left: auto; margin-right: auto; width: 100%;"><p class="svelte-sk2pjj">If you are only here for the playable demo, jump right to it by
          clicking this button:</p> <button class="h-20 w-60 element3d button3d">Jump to Demo!</button></div> <p class="svelte-sk2pjj">In this project I take a look at WebGPU, a modern GPU API for the
        browser. The first chapters introduce you to the world of GPUs and GPU
        computing, which can be quite complex and confusing when first learning
        about this topic. After that, I take a look at the WebGPU architecture,
        the API structure and compare WebGPU briefly to its predecessor, WebGL.
        With a short introduction to WGLS, WebGPU&#39;s custom shading language,
        the code-heavy parts begin. First I show the classic beginner program
        every graphics programmer starts with, Hello Triangle. Then, because
        simple tutorials like <em>Hello Triangle</em> do not convey how a technology
        is actually used or how real problems are solved with a technology, I also
        describe the small* demo I&#39;ve created. In the demo you are a boat, and
        you can swim to the left and right and also throw out your fishing rod.</p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">* As you will see, small is a relative term. The feature set of the
          demo is small but its codebase is not.</p></blockquote> <p class="svelte-sk2pjj"><img class="img-in-text svelte-sk2pjj" alt="demo"/></p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Footage of the demo project created in order to take a look at WebGPU</p></blockquote> <h2 id="content" class="svelte-sk2pjj">Content</h2> <ul class="svelte-sk2pjj"><li class="svelte-sk2pjj"><a href="#how-does-a-gpu-work" class="svelte-sk2pjj">How does a GPU work</a></li> <li class="svelte-sk2pjj"><a href="#pipelines" class="svelte-sk2pjj">Pipelines</a> <ul class="pb-1 svelte-sk2pjj"><li class="svelte-sk2pjj"><a href="#graphics-pipeline" class="svelte-sk2pjj">Graphics Pipeline</a></li> <li class="svelte-sk2pjj"><a href="#compute-pipeline" class="svelte-sk2pjj">Compute Pipeline</a></li> <li class="svelte-sk2pjj"><a href="#workgroups" class="svelte-sk2pjj">Workgroups</a></li></ul></li> <li class="svelte-sk2pjj"><a href="#webgpu-architecture" class="svelte-sk2pjj">WebGPU Architecture</a> <ul class="pb-1 svelte-sk2pjj"><li class="svelte-sk2pjj"><a href="#example-rendering" class="svelte-sk2pjj">Example Rendering</a></li></ul></li> <li class="svelte-sk2pjj"><a href="#webgpu-as-successor-to-webgl" class="svelte-sk2pjj">WebGPU as successor to WebGL</a></li> <li class="svelte-sk2pjj"><a href="#webgpu-shading-language" class="svelte-sk2pjj">WebGPU Shading Language</a></li> <li class="svelte-sk2pjj"><a href="#hello-triangle" class="svelte-sk2pjj">Hello Triangle</a></li> <li class="svelte-sk2pjj"><a href="#webgpu-for-developing-games" class="svelte-sk2pjj">WebGPU for developing games</a> <ul class="pb-1 svelte-sk2pjj"><li class="svelte-sk2pjj"><a href="#ecs-entity-component-system" class="svelte-sk2pjj">ECS - Entity Component System</a></li> <li class="svelte-sk2pjj"><a href="#subdivision-with-compute-shaders" class="svelte-sk2pjj">Subdivision with Compute Shaders</a></li></ul></li> <li class="svelte-sk2pjj"><a href="#where-to-use-webgpu" class="svelte-sk2pjj">Where to use WebGPU</a></li> <li class="svelte-sk2pjj"><a href="#final-words" class="svelte-sk2pjj">Final words</a></li> <li class="svelte-sk2pjj"><a href="#playableDemo" class="svelte-sk2pjj">Demo</a></li></ul> <h2 id="how-does-a-gpu-work" class="svelte-sk2pjj">How does a GPU work</h2> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><strong>Note:</strong> In this document the terms &#39;GPU&#39; and &#39;Graphics
          card&#39; are used interchangeably, even if the GPU technically only describes
          the chip soldered to the Graphics card, which also contains Memory, a Heat
          sink, fans etc.</p></blockquote> <p class="svelte-sk2pjj">To understand WebGPU, its goals, and its design decisions, we first need
        to understand the difference between a CPU and a GPU. The CPU (or
        Central Processing Unit) is often compared to the brain of a human. The
        CPU can calculate a variety of different things and can handle data in
        many different forms. It can run arbitrary code with incredible speeds.
        Modern CPUs like the AMD Ryzen 9 7900X have clock speeds of more than 5
        GHz on 12 CPU cores. As a stark contrast, a modern top-of-the-line GPU
        (or Graphics Processing Unit) like the Nvidia RTX 5090 has a clock speed
        of around 2 GHz but contains around 21.760 cores to process data. But
        there is a catch. While the CPU cores are very versatile and can work
        independently, the GPU cores can (most of the time) only do special
        calculations and need to run in groups with the same code. But because
        GPUs are originally designed to do graphics programming tasks, this is
        not a drawback. In graphics programming you often need to do simple
        operations very often. Consider coloring in a Full-HD image. For that
        you need to determine the color of each pixel and write it into a
        buffer, which is then displayed. With that, you would already have about
        2 million operations just to write the correct color into the color
        buffer. Doing this sequentially can take a long time (in compute terms).
        Doing this parallel with multiple threads / cores can lead to problems
        because threads need to acquire locks to safely interact with each
        other.</p> <p class="svelte-sk2pjj">To tackle this issue, every GPU uses a simple trick: Just don&#39;t use
        locks but use context and trust the developer to write code that does
        not interfere across threads / cores.</p> <p class="svelte-sk2pjj">All those 2 million operations to calculate a color and write to the
        same buffer are independent from each other, even if they are using the
        same resources. We know that the color buffer has a place for each
        pixel, so we can just trust the program executed on the GPU that it will
        only write its pixel information to its designated location in the
        buffer and execute the calculations of each pixel in parallel.</p> <p class="svelte-sk2pjj">The key takeaways are that the GPU has way more, but much simpler, cores
        than a CPU. The GPU can also do many things in parallel without thinking
        about locks or semaphores because the GPU&#39;s architecture allows its
        different cores to access the same resources in parallel. But how
        exactly are GPU calculations being performed? How can a programmer
        define what a GPU should do and on what data? For that, we have to take
        a look at the architecture of GPU APIs, which communicate with the
        hardware to allow calculations to be run on the GPU.</p> <h2 id="pipelines" class="svelte-sk2pjj">Pipelines</h2> <p class="svelte-sk2pjj">To do calculations on a CPU, you just &quot;throw&quot; operations and
        data at the CPU, and it does its magic and returns you the result. The
        GPU, on the other hand, first needs to be configured so it knows exactly
        what kind of data comes in and what to do with this data. But once the
        GPU is configured, it can handle massive amounts of data. This
        data-driven compute model is called a pipeline. If you have defined a
        pipeline, you can just push data in on one end and get the expected
        result on the other end at an incredible rate. To illustrate the
        data-driven / throughput-driven architecture of a GPU, consider the
        following:</p> <p class="svelte-sk2pjj">A modern CPU has memory access speeds in the tenths of gigabytes per
        second. Using DDR5-5600 RAM you can, for example, expect transfer rates
        of about 70 GB/s. A modern GPU, on the other hand, has transfer speeds
        measured in terabytes per second. The NVIDIA RTX 5090 can read up to 1.8
        TB/s from its internal GDDR7 VRAM.</p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><strong>Note</strong>: This example compares system memory with
          graphics memory and does not consider caches in any way or form. This
          is because caches do not effect the maximum transfer rates of memory.</p></blockquote> <p class="svelte-sk2pjj">There are two types of pipelines within WebGPU which will be looked at.</p> <h3 id="graphics-pipeline" class="svelte-sk2pjj">Graphics Pipeline</h3> <p class="svelte-sk2pjj">The main task of a GPU is the transformation of a 3D scene into a 2D
        image to be shown on a screen. We will take a look at the traditional
        rasterization pipeline, which is still used in most of the 3D
        applications running in real-time today. We will not look into
        Ray-/Pathtracing. To convert a 3D scene into a 2D image, data needs to
        be transformed in many different ways. For that there is the graphics
        pipeline, which describes exactly what and when which calculations are
        performed on the data. In the case of the graphics pipeline, you enter
        data like 3D models, textures, materials, lighting information, viewport
        size, etc., and the result is a 2D image.</p> <p class="svelte-sk2pjj">The graphics pipeline consists of different stages but can be
        categorized into three different parts. The following image shows the
        different grouped stages of the render pipeline.</p> <p class="svelte-sk2pjj"><img class="block w-[100%] object-contain" alt="renderpipeline"/></p> <h4 id="application-" class="svelte-sk2pjj">Application:</h4> <p class="svelte-sk2pjj">This stage prepares data to be send to the GPU. In games this step
        includes tasks like collision detection, physics simulation etc.
        It&#39;s executed fully on the CPU, which is why it will not be examined
        here and is marked with dashed lines in the image above.</p> <h4 id="geometry-" class="svelte-sk2pjj">Geometry:</h4> <p class="svelte-sk2pjj">The geometry step is responsible for calculations regarding polygons and
        vertices. The first sub-step is the <strong>Vertex Shader</strong>, a
        GPU program defined by the developer to do various different tasks. It
        takes vertices as input, often consisting of 3D position, normal data,
        and texture coordinates. The vertex shader transforms the vertex data to
        move objects from model space to world space. It’s essentially the act
        of “placing” a 3D object into a scene with multiple objects relative to
        a world origin. After that, each vertex in the “world” is transformed
        based on the camera. That means that if you are looking around in a
        video game, it’s not you that is rotating and moving, but rather the
        whole universe around you (the camera), and you are perfectly still.</p> <p class="svelte-sk2pjj">The output of the vertex shader are still only vertices. The next
        substage, the <strong>Primitive Assembly</strong>, then creates
        primitives such as triangles and lines.</p> <p class="svelte-sk2pjj">Those are fed into <strong>Geometry / Tesselation</strong> Shaders. These
        special shaders can create new geometry by, for example, subdividing big
        triangles into smaller triangles. Because the Geometry / Tessellation shader
        comes after the vertex shader, creating new vertices in those steps doesn’t
        come with a hefty performance penalty. WebGPU does not support Geometry nor
        Tessellation shaders. That’s why I won’t dive any deeper, even if they are
        very interesting.</p> <p class="svelte-sk2pjj">A very nice example of what tessellation can look like and how powerful
        it can be can be found <a href="https://www.youtube.com/watch?v=p_VpAMaxwpY" class="svelte-sk2pjj">here</a>. While <strong>Geometry</strong> / <strong>Tesselation</strong> steps are
        optional, the last two steps of the Geometry Stage are not.</p> <p class="svelte-sk2pjj">The <strong>Clipping</strong> stage removes all primitives outside the
        camera frustum, so “you don’t get what you don’t see.” And the last
        geometry stage, the <strong>Viewport Transformation</strong>, prepares
        the geometry data for the Rasterization by projecting the vertices onto
        the viewport plane.</p> <h4 id="rasterization-" class="svelte-sk2pjj">Rasterization:</h4> <p class="svelte-sk2pjj">The rasterization stage uses the data from the Geometry stage to compute
        the color values of each pixel in the final image. The first substage,
        the <strong>Rasterizer</strong>, takes the projected vertex data and
        generates fragments (often equal to pixels). Each fragment is assigned
        different interpolated values, calculated from the three vertices from
        the original corresponding triangle. Those interpolated values represent
        the input to the next substage, the Fragment Shader.</p> <p class="svelte-sk2pjj">The <strong>Fragment Shader</strong> determines the color of the fragments,
        which again are typically 1:1 mappings to pixels. Within the Fragment Shader
        the developer can, for example, read from texture data or calculate lighting
        information to determine what color a pixel should be.</p> <p class="svelte-sk2pjj">That’s it! As you can see, a lot of heavy lifting has to happen to be
        able to render a 3D scene into a 2D image.</p> <h3 id="compute-pipeline" class="svelte-sk2pjj">Compute Pipeline</h3> <p class="svelte-sk2pjj">Besides rendering images, modern GPUs are often used for AI related
        tasks. The reason is that rendering and AI tasks share fundamentals:
        float matrix calculations. While rendering needs those to, for example,
        transform and translate the position of objects in 3D space or do
        projections to reduce the dimension of data, in AI tasks, matrix
        operations are used for linear transformations used in nearly every
        modern AI model today. For calculations not related to graphics
        programming, a whole different, much simpler pipeline is used, the
        Compute Pipeline.</p> <p class="svelte-sk2pjj">The Compute Pipeline is so simple that it only consists of one part, a
        GPU program called Compute Shader. A Compute Shader takes an arbitrary
        input and returns an arbitrary output. For example, it&#39;s easily
        possible to create a Compute Shader that takes an array of floats and
        returns an array where each float is doubled. More on compute shaders
        later.</p> <p class="svelte-sk2pjj">Those differences between the CPU and GPU and how the different
        pipelines are structured are fundamental to understanding WebGPU. In
        later sections we will take a look at how WebGPU makes use of those
        pipelines and what to expect when trying to develop software using
        WebGPU.</p> <h3 id="workgroups" class="svelte-sk2pjj">Workgroups</h3> <p class="svelte-sk2pjj">Because of the special GPU architecture, thread execution on the GPU is
        a little different from thread execution on the CPU. While CPU threads
        can be dispatched in any quantity, GPU threads work within so called
        workgroups.</p> <p class="svelte-sk2pjj">A workgroup is a 3D collection of threads that are run together and
        often share memory. The defined workgroup size within a Compute Shader
        is static and can&#39;t be changed on the fly, only when creating a new
        Compute Pipeline. A workgroup defined with size <code>(3, 4, 2)</code> can
        be imagined as a cuboid with sides as long as the dimensions:</p> <p class="svelte-sk2pjj"><img alt="workgroup"/></p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Image from <a href="https://webgpufundamentals.org/webgpu/lessons/webgpu-compute-shaders.html" class="svelte-sk2pjj">https://webgpufundamentals.org/webgpu/lessons/webgpu-compute-shaders.html</a></p></blockquote> <p class="svelte-sk2pjj">The perfect size for a workgroup depends on the underlying GPU. As an
        abstraction layer, WebGPU cannot infer the perfect workgroup size. But
        modern GPUs are often constructed in a way that 64 threads are running
        in lockstep, which means that 64 threads are running exactly the same
        code at exactly the same time but only on different data. This can
        vaguely be compared with SIMD instructions. As with many things in
        graphics programming, the workgroup size can&#39;t just be set but has
        to be tested and chosen individually for each hardware configuration.
        The size of 64 is a good starting point and should yield the best
        results in most of the cases.</p> <p class="svelte-sk2pjj">But the workgroup size is not the only variable to tweak to be able to
        dispatch a massive amount of parallel running threads. In fact, the
        workgroup size defines the lower bound on how many threads have to at
        least run to fulfill a task. When dispatching a Compute Shader to the
        GPU, you also have to specify an amount of workgroups to dispatch. You
        could, for example, call <code>dispatchWorkgroups(4,3,2)</code> to dispatch
        4*3*2 = 24 workgroups, also defining a cuboid shape, which would result in
        24 * 24 = 576 threads.</p> <p class="svelte-sk2pjj"><img alt="dispatch"/></p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Image from <a href="https://webgpufundamentals.org/webgpu/lessons/webgpu-compute-shaders.html" class="svelte-sk2pjj">https://webgpufundamentals.org/webgpu/lessons/webgpu-compute-shaders.html</a></p></blockquote> <p class="svelte-sk2pjj">Perhaps you are asking yourself: <em>Why make it so difficult and convoluted to run things in parallel?</em></p> <p class="svelte-sk2pjj">We already concluded that the workgroup size is dependent on the GPU
        architecture. It&#39;s mainly bound to the memory layout and what data
        is processed in memory. If we have, for example, just a 1D array of
        floats to process, a workgroup size of <code>(64, 1, 1)</code> could be
        valid. On the other hand, if we have a 2D image to process, the size of <code>(8, 8, 1)</code> would be more fitting and much more performant. This
        is because of the internal GPU memory layout, memory access patterns and
        address calculation. This topic is extremely complex, but what to do can
        be reduced to one sentence:</p> <p class="svelte-sk2pjj"><em>Always fit the dimensions of the workgroup to the dimensions of the
          data/algorithm.</em></p> <p class="svelte-sk2pjj">Okay, but why do we need to also define a 3D size when dispatching
        workgroups? Why can&#39;t we just set the workgroup size to, for
        example, <code>(1024, 1024, 1)</code>? This is because the workgroup
        size is limited to 256 threads, again because this number fits the GPU
        hardware pretty well. But there are often tasks that could benefit from
        running on more than 256 threads. For that, multiple workgroups need to
        be dispatched. To still fit the dimensionality of the data/algorithm,
        the dispatching also happens to accept three dimensions.</p> <p class="svelte-sk2pjj">The last thing I want to mention when talking about workgroups is
        overdispatching. Because a workgroup has a fixed size, it&#39;s often
        not possible to only dispatch as many threads as actually needed.
        Dispatching fewer threads is not possible because this means that data
        that needs to be processed is not processed. Thus, the most common case
        is that more threads are dispatched as needed. To ensure that those
        threads do not mess with memory or waste GPU resources, overdispatching
        protection needs to happen.</p> <p class="svelte-sk2pjj">Even if we did not take a look at the WebGPU shading language yet, here
        is some code to point out overdispatching protection. In almost every
        compute shader program you can spot something along these lines:</p> <!> <p class="svelte-sk2pjj">The thread ID describes the position of the thread inside the cuboid of
        all dispatched threads and identifies a thread uniquely. As you can see,
        overdispatching protection is just checking the thread ID to ensure that
        the current thread has work and is not out of the data bounds.</p> <h2 id="webgpu-architecture" class="svelte-sk2pjj">WebGPU Architecture</h2> <p class="svelte-sk2pjj">The workflow of WebGPU (and almost any other modern graphics API) is as
        follows:</p> <p class="svelte-sk2pjj">First, you are specifying the pipeline to exactly instruct the GPU what
        data to expect in what stage and how exactly to process the data. After
        that, you prepare the data to be uploaded on the GPU by bringing it into
        the correct format, which are often just byte arrays. In the last step,
        you need to tell the GPU to execute a command, like drawing a triangle
        with a specified GPU pipeline. Currently there are two different
        paradigms to handle GPU tasks.</p> <p class="svelte-sk2pjj">The first is to have a global state machine like OpenGL and WebGL do.
        This state machine is very easily configurable because each resource and
        API call is easily available everywhere.</p> <p class="svelte-sk2pjj">On the other hand, there is the explicit definition of state which, for
        example, Vulcan and WebGPU use. Having to define state via objects and
        structs enables the developer to have a more detailed control over what
        is actually happening inside the GPU. But it comes at the cost of having
        to write more code and having to think more about the overall
        architecture the software has to have. WebGPU tries to enable the
        developers to have a firm control over everything happening regarding
        the GPU while also keeping it simple. For that, WebGPU also uses the
        object and structs approach and lets the developer handle state
        explicitly. To accomplish tasks like rendering and computing, WebGPU
        offers many different interfaces in its API. The general starting point
        of each WebGPU application is the <code>GPUDevice</code> which is
        responsible for interacting with the GPU. The <code>GPUDevice</code> is
        an abstraction of all the tasks the GPU can perform. It uses an <code>GPUAdapter</code> which is an abstraction of the actual hardware, and a <code>GPUCanvasContext</code> to render the output to. The following tables
        show the different interfaces, used most commonly when working with WebGPU,
        categorized by their usage.</p> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">Ressources</th><th style="text-align:left"></th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUBuffer</code></td><td style="text-align:left" class="svelte-sk2pjj">A block of memory to store data on the GPU</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUSampler</code></td><td style="text-align:left" class="svelte-sk2pjj">Description of how a shader has to transform / filter texture
              resources</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUTexture</code></td><td style="text-align:left" class="svelte-sk2pjj">A special block of memory containing Textures to Sample from</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUTextureView</code></td><td style="text-align:left" class="svelte-sk2pjj">A handle to a GPUTexture further specifying how to interpret and
              access the data</td></tr></tbody></table> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Resources represent physical memory</p></blockquote> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">Encoders</th><th style="text-align:left"></th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUCommandEncoder</code></td><td style="text-align:left" class="svelte-sk2pjj">Collects a sequence of GPU commands to be issued to the GPU</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPURenderPassEncoder</code></td><td style="text-align:left" class="svelte-sk2pjj">Groups commands related to Vertex/Fragment shader stages</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUComputePassEncoder</code></td><td style="text-align:left" class="svelte-sk2pjj">Groups commands related to the Compute shader stage</td></tr></tbody></table> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Encoders collect GPU commands</p></blockquote> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">Pipelines</th><th style="text-align:left"></th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUComputePipeline</code></td><td style="text-align:left" class="svelte-sk2pjj">Controls the Compute shader stage</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUPipelineLayout</code></td><td style="text-align:left" class="svelte-sk2pjj">Defines the layout of a Pipeline by for example specifying what
              resources are used</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPURenderPipeline</code></td><td style="text-align:left" class="svelte-sk2pjj">Controls the Vertex/Fragment Shader stages</td></tr></tbody></table> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Pipelines describe the specific state of Compute and Render Pipelines</p></blockquote> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">BindGroups</th><th style="text-align:left"></th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUBindGroup</code></td><td style="text-align:left" class="svelte-sk2pjj">Defines a bundled group of Ressources to be used in a shader</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>GPUBindgrouplayout</code></td><td style="text-align:left" class="svelte-sk2pjj">Defines the layout of a GPUBindGroup</td></tr></tbody></table> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">BindGroups map between Resource-Slots, defined in Shaders, and actual
          resources like GPUBuffer and Texture</p></blockquote> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">ShaderModule</th><th style="text-align:left"></th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>ShaderModule</code></td><td style="text-align:left" class="svelte-sk2pjj">Describes what to do in an shader Vertex/Fragment/Compute Shader
              stage</td></tr></tbody></table> <br/> <p class="svelte-sk2pjj">Many of those objects are created by calling the corresponding function
        on the <code>GPUDevice</code>. Consider the following code:</p> <!> <p class="svelte-sk2pjj">You can see a clear pattern. To create anything related to the GPU, you
        have to use the correct function on the <code>GPUDevice</code>. Each of
        those functions takes a configuration object as input, which describes
        how exactly your requested object should be configured. In the case of
        the <code>createBuffer</code> function, the configuration could look like
        this:</p> <!> <p class="svelte-sk2pjj">This creates a GPUBuffer with a size of 64 bytes and a specific usage
        mode. The usage <code>UNIFORM</code> is used to be able to bind this
        buffer in a bind group.<br/>Each and every function expects an object
        with many different, partially optional, settings to create the correct
        GPU related object.</p> <p class="svelte-sk2pjj">This makes the usage of the architecture very simple and uniform.</p> <ol><li class="svelte-sk2pjj">Create a configuration of how your requested object should look like</li> <li class="svelte-sk2pjj">Request that object by calling the corresponding function from the <code>GPUDevice</code></li> <li class="svelte-sk2pjj">use the created object</li></ol> <h3 id="example-rendering" class="svelte-sk2pjj">Example Rendering</h3> <p class="svelte-sk2pjj">Let&#39;s take a look at the concept of how rendering is done on the
        GPU.</p> <p class="svelte-sk2pjj">The most important concept is that in WebGPU you are not dispatching
        commands directly to the GPU but rather collecting a series of commands
        and then dispatching a list of things to do to the GPU.</p> <p class="svelte-sk2pjj">The <code>CommandEncoder</code> encodes commands to be dispatched to the
        GPU. Those commands are grouped into Passes, for example, a RenderPasses
        for opaque objects, a RenderPass for transparent objects, or
        ComputePasses. Each pass is recording corresponding GPU commands like
        setting correct resources and configurations, binding data, and doing <code>draw</code> calls. The <code>draw</code> call instructs the GPU to actually do the
        calculations to draw the specified amount of triangles to the screen by
        pushing the corresponding data through the pipeline. By calling the <code>finish()</code> function on the <code>CommandEncoder</code> a buffer containing all
        those instructions for the GPU is created. To actually instruct the GPU
        to do the defined calculations, the <code>CommandBuffer</code> has to be
        written to the <code>GPUCommandQueue</code>. In code this can look
        something like this, often being spread amongst multiple files
        responsible for different RenderPasses.</p> <!> <h2 id="webgpu-as-successor-to-webgl" class="svelte-sk2pjj">WebGPU as successor to WebGL</h2> <p class="svelte-sk2pjj">Before we take a look at WebGPUs custom Shader language, let&#39;s
        compare WebGPU to its predecessor, WebGL. As previously mentioned, the
        biggest difference is the API&#39;s architecture and the functionality.
        Consider the following code to set up WebGPU and clear the canvas:</p> <!> <p class="svelte-sk2pjj">As seen in a previous code snippet, WebGPU collects all GPU commands
        with the <code>GPUCommandEncoder</code>and dispatches all commands to
        the GPU simultaneously. This is done because WebGPU is designed to be
        async. As previously mentioned, WebGPU does not have a global state
        machine, it instead lets you define structures and objects that describe
        exactly what the GPU has to do. Instead of directly executing tasks,
        WebGPU forces the user to &#39;record&#39; all actions in the correct
        order with all corresponding properties. Those recorded actions are then
        dispatched together to the GPU queue, which works asynchronously. This
        allows the application to record different commands in parallel,
        boosting the CPU performance. But more importantly, it eliminates the
        waiting of the CPU for the GPU to render. After the submission of the
        list of commands to the GPU queue, the CPU can directly start to crunch
        data for the next frame.</p> <p class="svelte-sk2pjj">On the other hand, consider the same task in WebGL, initiating the
        renderer and clearing the canvas.</p> <!> <p class="svelte-sk2pjj">As you can see, WebGL is very simple. After the <code>gl</code> context
        is received, you can just call the necessary functions on this context
        and the action is performed immediately on the GPU. The <code>gl.clear(...)</code> function, for example, clears the canvas with the specified color, previously
        set with <code>gl.clearColor(...)</code>. The main problem with WebGL is
        that when calling a function like <code>clear</code> or <code>clearColor</code> the CPU has to read and write the global state and
        then communicate with the GPU driver to execute the command. This can hurt
        performance, especially when there are many commands. If a 3D scene has hundreds
        or even thousands of different draw calls because it has many different textures
        and materials, this can lead to overhead and long idle times for the CPU,
        where compute resources are wasted. WebGL needs to be used synchronously
        because it has a global context consisting of one big state machine, which
        needs to be configured correctly before doing a draw call. If multiple threads
        were to access this state machine in parallel, WebGL could not guarantee
        that when a draw call is dispatched, that all configurations are still correct.</p> <p class="svelte-sk2pjj">This makes WebGPU way more feasible for applications where the CPU usage
        is critical. While WebGPU&#39;s async style is way more efficient, it
        clearly has the disadvantage of having to write more boilerplate code
        and manage state by yourself. This aligns with other modern graphics
        APIs, which influenced WebGPU and where no state machine is used.
        Vulcan, for example, is famous for its 1000 lines of boilerplate code to
        render a single triangle, but it is also famous for being extremely
        performant.</p> <p class="svelte-sk2pjj">The following code is a direct example of the different approaches
        between WebGL and WebGPU. While WebGL uses just functions to configure
        the WebGL state machine and to do tasks, WebGPU configures objects with
        explicit context and works asynchronously with a task queue on the GPU:</p> <!> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><strong>Note:</strong> While WebGL has an explicit <code>gl.clear()</code> call, WebGPU calls the <code>clear</code> function to he start of every
          frame / renderpass automatically</p></blockquote> <p class="svelte-sk2pjj">Besides the architecture being focused on being async, WebGPU also has
        more/different features than WebGL. The biggest feature is the support
        of general purpose computing on the GPU, also called Compute Shaders.
        More on them later. First, let&#39;s look at the new programming
        language WebGPU introduces to write GPU programs, because it does not
        use the older GLSL (OpenGL Shading Language), which WebGL and OpenGL
        use.</p> <h2 id="webgpu-shading-language" class="svelte-sk2pjj">WebGPU Shading Language</h2> <p class="svelte-sk2pjj">WebGPU uses WGSL (WebGPU Shading Language, pronounced
        &#39;wig-sull&#39;), which is an abstraction language to be able to be
        compiled to other intermediate languages for Graphics APIs like SPIR-V
        (Standard Portable Intermediate Language), DXIL (DirectX Intermediate
        Language) and MSL (Metal Shading Language). WGSLs syntax is influenced
        by Rust and Metal Shading Language, Apple&#39;s own shading language for
        Apple&#39;s GPU framework called Metal. WGSL is, like other shading
        languages, strictly typed to provide the most information to the
        compiler possible. Those types include <code>bool</code>, <code>i32</code>, <code>u32</code> and <code>f32</code> but also two,
        three, and four dimensional vectors <code>vecN&lt;T&gt;</code> and
        matrices <code>matNxM&lt;f32&gt;</code> where <code>N</code> and <code>M</code> must be from &#123;2, 3, 4&#125;. With <code>let</code> and <code>var</code> there are immutable and mutable modifiers for variable declaration. Keywords
        to change the control flow include <code>if</code>, <code>switch</code>, <code>for</code>, <code>while</code> and <code>loop</code>, but also <code>break</code> <code>continue</code> and <code>return</code>. WGSL allows for function definition and function
        calling. Like other shading languages, there are many functions already
        implemented. For example, functions like <code>sin</code>, <code>max</code>, <code>ceil</code> or <code>normalize</code> which are functions
        essential for writing shaders.</p> <p class="svelte-sk2pjj">A simple WGSL function to be used in a game of life simulation could
        look something like this:</p> <!> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><strong>Note</strong>: <code>getCell</code> is also a custom function
          returning the aliveness value of an cell at <code>x</code>,<code>y</code></p></blockquote> <p class="svelte-sk2pjj">In the example above, you can easily see the influence of Rust on the
        syntax. Defining functions with the <code>fn</code> keyword and adding
        type information with <code>: T</code> is typical to Rust.</p> <p class="svelte-sk2pjj">To further define context for the compiler, there are also many
        different annotations, marked with an <code>@</code> symbol, like <code>@vertex</code> for marking a function as the entrypoint for a vertex shader and <code>@fragment</code> or <code>@compute</code> to mark a function as a entrypoint for a fragmant
        or compute shader.</p> <p class="svelte-sk2pjj">The following table shows annotations with explanations and examples
        that I used in this project.</p> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">Annotation</th><th style="text-align:left">Description</th><th style="text-align:left">Example</th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@group</code></td><td style="text-align:left" class="svelte-sk2pjj">defines the bindgroup of a resource</td><td style="text-align:left" class="svelte-sk2pjj"><code>@group(0) @binding(0) var&lt;storage, read&gt; in_data : f32;</code></td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@binding</code></td><td style="text-align:left" class="svelte-sk2pjj">defines the position inside a bindgroup</td><td style="text-align:left" class="svelte-sk2pjj"><code>@group(0) @binding(0) var&lt;storage, read&gt; in_data : f32;</code></td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@location</code></td><td style="text-align:left" class="svelte-sk2pjj">defines the position of in-/output of a shader</td><td style="text-align:left" class="svelte-sk2pjj"><code>struct Data location(0) position : vec4f}</code></td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@builtin</code></td><td style="text-align:left" class="svelte-sk2pjj">specifics that a variable comes from a built-in feature of WebGPU</td><td style="text-align:left" class="svelte-sk2pjj"><code>@vertex fn vs1(@builtin(vertex_index) id: u32)</code></td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@vertex</code></td><td style="text-align:left" class="svelte-sk2pjj">Entrypoint for Vertex Shaders</td><td style="text-align:left" class="svelte-sk2pjj"><code>@vertex fn vs1()</code></td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@fragment</code></td><td style="text-align:left" class="svelte-sk2pjj">Entrypoint for Fragment Shaders</td><td style="text-align:left" class="svelte-sk2pjj"><code>@fragment fn fs1()</code></td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@compute</code></td><td style="text-align:left" class="svelte-sk2pjj">Entrypoint for Compute Shaders</td><td style="text-align:left" class="svelte-sk2pjj"><code>@compute @workgroup_size(8,8)</code></td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>@workgroup_size</code></td><td style="text-align:left" class="svelte-sk2pjj">Sets the size how many threads are in a workgroup in a compute
              shader</td><td style="text-align:left" class="svelte-sk2pjj"><code>@compute @workgroup_size(8,8)</code></td></tr></tbody></table> <p class="svelte-sk2pjj">As you can see, some attributes are often combined with other
        attributes, like <code>@compute</code> defining a compute shader and <code>@workgroup_size</code> specifying the number of threads for this compute
        shader.</p> <p class="svelte-sk2pjj">Two other attributes used together are the <code>@group</code> and <code>@binding</code> attributes. If you, for example, have a shader that expects one bind group
        with two properties, <code>in_data</code> and <code>out_data</code> then your shader code has to contain something along
        these lines:</p> <!> <p class="svelte-sk2pjj">In this example there are two variables defined, two arrays containing
        only <code>f32</code> numbers. Both arrays are bound in the same
        bindgroup (<code>@group(0)</code>), and inside the pointed brackets is
        also defined how the data is accessed. While <code>in_data</code> can
        only be read, <code>out_data</code> can also be written to. Generally
        speaking, WGSL is not reinventing the wheel. It’s just a shading
        language, used to define programs that will run on a GPU. The only real
        architectural difference between other shading languages and WGSL is
        that WGSL focuses on safety via strict typing in combination with
        explicit declaration of access patterns (like defining if only read or
        also write access is needed) and a very strict resource binding syntax
        via <code>@group</code> and <code>@binding</code> annotations. Because WGSL
        was designed to be run on the web, and thus it is to be expected that it
        has to run on a very heterogeneous set of compute devices, WGSL tries to
        minimize the interpretation space by being very explicit.</p> <p class="svelte-sk2pjj">To learn more about WGSL visit <a href="https://www.w3.org/TR/WGSL/" class="svelte-sk2pjj">the WGSL documentation</a> which is about 350 pages of features and definitions of what WGSL offers.
        This document is also great to always have open on the side while programming
        WebGPU shaders.</p> <h2 id="hello-triangle" class="svelte-sk2pjj">Hello Triangle</h2> <p class="svelte-sk2pjj">This chapter shows the most basic WebGPU application there is, the
        beginner&#39;s project for every graphics programmer, Hello Triangle! In
        this example you can see the setup needed to create a WebGPU application
        and what is needed to render a red triangle on screen.</p> <p class="svelte-sk2pjj">The following steps are also marked in the code:</p> <ol><li class="svelte-sk2pjj">Create the <code>GPUDevice</code> by using a Canvas and a <code>GPUAdapter</code></li> <li class="svelte-sk2pjj">Define the data to be rendered, in our case one triangle</li> <li class="svelte-sk2pjj">Create a <code>GPURenderPipeline</code> describing what the code is in
          each stage (vertex/fragment) and how vertex data should be read (triangle-list).
          Also define how a shader should read data and where to expect it (shaderLocation:0)</li> <li class="svelte-sk2pjj">Do the actual render loop each frame <ol><li class="svelte-sk2pjj">Record all GPU commands with a command encoder</li> <li class="svelte-sk2pjj">Set the pipeline and data to process</li> <li class="svelte-sk2pjj">Draw the triangle by doing a draw call</li></ol></li></ol> <!> <p class="svelte-sk2pjj">And here is the Vertex and Fragment Code:</p> <!> <p class="svelte-sk2pjj">In this example you can see that you need a lot of code to just render a
        single triangle on screen. The code is also not very flexible and does
        not include any steps like converting vertex positions from local- to
        world- to camera space. But it outlines the general workflow flow of
        WebGPU. You need to first prepare data and define all processing steps.
        Then you need to start recording the GPU commands. While recording, for
        each object to render (here only a single triangle) you need to set the
        correct RenderPipeline configuration, the correct data and dispatch a
        draw call. Only after submitting the command queue, the GPU starts to
        execute all commands given to it.</p> <p class="svelte-sk2pjj">This process feels tedious, but it&#39;s designed to be! By not
        abstracting away many things and having &quot;direct&quot; contact with
        the GPU you have a very strong control on what exactly the GPU has to
        do. In the world of graphics programming and real time rendering, this
        can make the difference between running with 30 or 144 frames per
        second.</p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><strong>Note:</strong> 144 frames per second is a common refresh rate for
          gaming monitors, while 30 frame a second is commonly agreed to be &#39;barely
          enough&#39; to play a video game smoothly</p></blockquote> <h2 id="webgpu-for-developing-games" class="svelte-sk2pjj">WebGPU for developing games</h2> <p class="svelte-sk2pjj">To really get a feeling for WebGPU, I decided to create a very, very
        small tech demo with no actual gameplay. The idea was to have a boat
        floating on water with a pretty background and to be able to cast a
        fishing rod and move left and right. I choose those use cases because
        they can demonstrate what actual problems in game development can look
        like and how to solve them with a graphics API like WebGPU. But first,
        allow me a brief detour.</p> <h3 id="ecs-entity-component-system" class="svelte-sk2pjj">ECS - Entity Component System</h3> <p class="svelte-sk2pjj">Perhaps you, dear reader, know about the Model View Controller paradigm
        used everywhere in software development. MVC is mostly about decoupling
        and centered around presentation and controlling. The biggest flaw (in
        terms of high performance computing for games) of MVC is the memory
        layout. A typical model class, like a player, contains many different
        data points, which are often stored side by side. Acting on those models
        requires the loading of their data into the CPU. Because of the CPU and
        memory architecture, there will be data fetched and cached that is not
        needed. The problem gets even worse if you consider CPU branch
        prediction and ahead of time caching. MVC systems can be very
        unpredictable when it comes to the memory usage patterns, especially
        when many indirections are used.</p> <p class="svelte-sk2pjj">To tackle this problem, modern game titles are using an Entity Component
        System, or ECS. It consists of three parts:</p> <p class="svelte-sk2pjj"><strong>Entities</strong> are just identifiers, which are represented as
        strings or, most of the time, just numbers.</p> <p class="svelte-sk2pjj"><strong>Components</strong> describe properties of entities like a position
        in 3D space, mesh data, animation data, etc. . They are stored in minimal
        structures / classes with no functions. Being minimal means that only data
        which is usually accessed together is actual stored together. So, for example,
        the 3D position, the mesh data and the animation data, would all be stored
        in individual structs/classes. Every kind of component is then stored in
        its own map.</p> <p class="svelte-sk2pjj"><strong>Systems</strong> take components as input and modify them.</p> <p class="svelte-sk2pjj">To better understand this, consider the following example:</p> <p class="svelte-sk2pjj">There is a <code>PhysicsBodyComponent</code> and a <code>TransformComponent</code>. The <code>PhysicsBody</code> has a <code>Velocity</code> while the <code>Transform</code> has a 3D <code>Position</code>. We
        could create a <code>PhysicsCalculationSystem</code> which takes a <code>Map&lt;number, PhysicsBodyComponent&gt;</code> and a <code>Map&lt;number,TransformComponent&gt;</code>. Then the system
        iterates over all <code>PhysicsBodyComponents</code>, also queries the
        corresponding <code>TransformComponent</code> and calculates a new <code>position</code> and updates the <code>TransformComponent</code>. In code this could look
        something like this:</p> <!> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj"><strong>Note</strong>: the actual calculation for applying a velocity
          may differ</p></blockquote> <p class="svelte-sk2pjj">This code has a huge advantage: the memory layout is data oriented,
        allowing much higher CPU throughput rates and bypassing CPU bandwidth
        bottlenecks because only data that is actually used is loaded. Another
        neat feature of this memory layout is that systems act on a whole array,
        making CPU caching and branch prediction much simpler and more
        efficient. With such a predictable layout, SIMD operations, for example,
        can be more easily used by the optimizer. For those reasons, Entity
        Component Systems are the de facto standard for modern data intensive
        applications in Realtime Graphics / Gaming. But because this document is
        about WebGPU and not game engines, I won&#39;t bother explaining exactly
        how non WebGPU related code works in detail. One thing you should have
        in mind is the idea of composition over inheritance. Adding properties
        and data by just creating components and linking them to entities works
        great with the more resource oriented WebGPU API than with other
        statemachine oriented APIs like WebGL. Furthermore, this allows for the
        aforementioned advantages.</p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">The data oriented approach is actually the same idea which drives
          Column oriented Database management systems, allowing them to
          outperform Row oriented DBMSs in terms of complex read intensive
          queries</p></blockquote> <p class="svelte-sk2pjj">End of detour.</p> <p class="svelte-sk2pjj">With that out of the way, we can also understand what role WebGPU takes
        when developing a game. There should be a <code>RenderSystem</code> having all data related to rendering as input. Then this system should configure
        the <code>GPURenderPipeline</code> as needed and dispatch data and commands
        to the GPU. Data used for rendering can be stored in a component. The component
        I developed for this example is defined as follows:</p> <!> <p class="svelte-sk2pjj">The component contains mesh data, dispatchable to the GPU. It also
        contains a material, which defines GPU resources, for example, the color
        and shader module to use to render the material.</p> <p class="svelte-sk2pjj">The actual update function of the <code>RenderSystem</code> looks like this:</p> <!> <p class="svelte-sk2pjj">Because of batching, instancing, and indexed rendering, the code is a
        little convoluted. A batch is a group of renderable data that shares the
        same PipelineConfiguration. Rendering in batches increases the
        performance of the GPU drastically because switching pipeline
        configurations costs a lot of time. The code does the following things
        in order:</p> <ol><li class="svelte-sk2pjj">Create a CommandEncoder and begin a new Renderpass</li> <li class="svelte-sk2pjj">Bind all data that does not change between different batches within
          the time of the current frame (e.g. the current time or CameraPosition
          )</li> <li class="svelte-sk2pjj">For each batch, configure the pipeline as needed. This includes
          setting shaders, textures, and mesh layouts</li> <li class="svelte-sk2pjj">Upload geometry data by setting the vertex buffer (and index buffer)</li> <li class="svelte-sk2pjj">Dispatch an (indexed) draw call</li></ol> <p class="svelte-sk2pjj">This general purpose render pass can render all renderable and opaque
        entities in this demo.</p> <h3 id="subdivision-with-compute-shaders" class="svelte-sk2pjj">Subdivision with Compute Shaders</h3> <p class="svelte-sk2pjj">Because one of the most valuable new features of WebGPU is the compute
        shader, I decided to also introduce a compute shader into the project.
        For that, I decided to create a subdivision compute shader, which takes
        a single quad, consisting of four positions, and subdivides it into many
        smaller triangles to create more detail on the water surface. Normally
        you would use a tessellation shader to dynamically add mesh details.
        Unfortunately, WebGPU does not have a tessellation stage, thus, a
        compute shader has to be used. Even if you are technically able to do
        anything you want in a compute shader, like tessellation, it has one
        drawback. While tessellation is done after the vertex shader, the
        compute shader has to run before the vertex shader. This has the
        consequence that if mesh data is enriched in detail and new vertices are
        created, the vertex shader has a lot more work to do. But in the case of
        this small demo, this is not a problem.</p> <p class="svelte-sk2pjj">The following code is a sample from the <a href="" class="svelte-sk2pjj">subdivider.ts</a> file, which contains the logic to dispatch the compute shader from <a href="" class="svelte-sk2pjj">subdivision.wgsl</a>.</p> <p class="svelte-sk2pjj">The example has two phases:</p> <ol><li class="svelte-sk2pjj"><p class="svelte-sk2pjj">The GPU is instructed to do the computations with the specified
            compute pipeline and bind group.</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">The augmented data inside the GPU memory has to be written back into
            main memory to be able to be handled by the CPU</p></li></ol> <!> <p class="svelte-sk2pjj">The effect of this subdivision is clearly visible when experimenting
        with different subdivision sizes, as seen in the following images:</p> <p class="svelte-sk2pjj"><img alt="low resolution water"/></p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Water with a 16x16 Subdivision (450 Tris)</p></blockquote> <p class="svelte-sk2pjj"><img alt="high resolution water"/></p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Water with a 64x64 Subdivision (7.938 Tris)</p></blockquote> <p class="svelte-sk2pjj"><img alt="extreme resolution water"/></p> <blockquote class="svelte-sk2pjj"><p class="svelte-sk2pjj">Water with a 512x512 Subdivision (522.242 Tris)</p></blockquote> <p class="svelte-sk2pjj">Even with over half a million triangles, the demo still runs with the
        target framerate of 100 Frames a second.</p> <h2 id="where-to-use-webgpu" class="svelte-sk2pjj">Where to use WebGPU</h2> <p class="svelte-sk2pjj">As seen, WebGPU is a high performance API, desigend to be a modern
        abstraction of a GPU, like Vulkan, but for the web. WebGPU offers the
        bare minimum to do tasks like rendering and computing on the GPU. This
        creates a problem when viewing WebGPU from the angle of fast-paced web
        development and prototyping. Of course it&#39;s possible to create a
        really nice (and resource-efficient) webpage using WebGPU to do a
        &quot;3D scroll effect&quot; like on <a href="https://silencio.es/" class="svelte-sk2pjj">this page</a>. Or even to program games directly for the web, but that&#39;s not
        what WebGPU is targeting.</p> <p class="svelte-sk2pjj">WebGPU is a modern foundation for other libraries like Three.js or
        Babylon.js. Those libraries simplify many difficult concepts by hiding
        them behind simple to use abstractions. One such case is material
        management. Materials describe properties of 3D objects and how exactly
        those objects should be rendered. Because WebGPU does not have the
        concept of materials built in, the developer needs to do its own
        implementation of materials, its caching, and so on. Libraries like
        Three.js already implement those difficult tasks so that a developer
        only needs to specify the properties of a material and Three.js
        automatically configures the render pipeline to correctly render the 3D
        scene with all different materials. Also, tasks like the transformation
        from local to world to camera-space and the management and execution of
        different render passes with the correct render order are way simpler in
        Three.js.</p> <p class="svelte-sk2pjj">When looking at games in the browser, a similar picture arises. It&#39;s
        way more important to have good tools to create and iterate fast than to
        have the fullest of control. While you can create a game with WebGPU
        directly, game engines like Unity can compile to WebGPU. Only in the
        rarest cases is it useful to use WebGPU directly. The game demo I
        created in this project has about 3200 lines of TypeScript code. A major
        part of this is controlling and managing resources. A very similar game
        could be created in a few hundred lines of code by just using Unity and
        then compiling to WebGPU.</p> <h2 id="final-words" class="svelte-sk2pjj">Final words</h2> <p class="svelte-sk2pjj">WebGPU is a modernization of WebGL, the foundation for every 3D
        application running in the browser. WebGPU is a boring technology!
        It&#39;s boring because it can afford to be boring. WebGPU does not need
        to have a user friendly, easy to use, and flashy list of functionalities
        like other web libraries and frameworks (e.g., React or Tree.js). WebGPU
        is simply a very powerful and modern abstraction of the GPU, and most
        developers, especially &quot;normal&quot; web developers, will never
        even use it directly. It is simple and powerful, but code gets very
        complex when trying to do the right abstractions yourself.</p> <p class="svelte-sk2pjj">Perhaps you are asking youself: <strong>Should I use WebGPU for X</strong>? I can very confidently say that you probably shouldn&#39;t. The
        following use cases are the only ones I can think of where asking this
        question is valid:</p> <ol><li class="svelte-sk2pjj">You are creating a 3D render library like Three.js</li> <li class="svelte-sk2pjj">You don&#39;t want to have any dependencies</li> <li class="svelte-sk2pjj">You need absolute control over everything happening on the GPU</li> <li class="svelte-sk2pjj">You want to learn about rendering and the GPU in general</li></ol> <p class="svelte-sk2pjj">Even if you are creating a 3D library or a high performance 3D
        application like a web based MRI viewer, you should at least consider
        using an abstraction to WebGPU like Three.js. Libraries like Three.js
        are maintained by many very skilled people who know exactly what they
        are doing. I would say the probability of creating an application
        directly with WebGPU having a better performance than a similar
        application created by using an abstraction layer like three.js is very
        small. This is because every minuscule design decision can impact the
        performance of the final application in a major way.</p> <p class="svelte-sk2pjj">Does this mean WebGPU is not usefull? NO! Quite the opposite. WebGPU is
        useful and long overdue. It brings modern GPU programming to the web,
        but nothing more. It will be forever a technology hidden behind
        brilliant abstractions, powering parts of the web without most people
        even noticing it.</p> <p class="svelte-sk2pjj">Now I present you the demo in all its glory:</p> <section id="playableDemo"><h1 class="svelte-sk2pjj">Demo</h1> <h2 class="text-xl svelte-sk2pjj">Some things to notice</h2> <p class="svelte-sk2pjj">To create this demo, I have coded many things that won&#39;t be
          noticed until you look at the code or have experience in the field of
          graphics programming. Here&#39;s a quick list of features. What I have
          created includes but is not limited to:</p> <ul class="svelte-sk2pjj"><li class="svelte-sk2pjj"><p class="svelte-sk2pjj">The concept of materials and the management of those A material
              contains everything needed to give a mesh its look. This includes
              textures, material properties, shaders, and so on.</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">Different render passes to render different parts of the scene,
              like opaque objects, transparent objects, and HUD elements, which
              are using an orthogonal projection</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">A system to render text Text is inherently hard to draw because
              there is no concept of text when rendering. You need to create a
              dynamic mesh on the fly, which then gets a texture of the text.
              For that you also need to have a font atlas, which is just all the
              letters and icons you want to have in your font in a texture.</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">A parallax effect in the background The parallax effect is done by
              splitting a background image in multiple layers and scrolling them
              at different speeds to create the illusion of movement and depth</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">An animation system Animating the fishing line of the boat while
              swimming and fishing is done with a texture atlas. Having a big
              texture that contains all animations of the boat and just choosing
              which part to render in which state allows for lower GPU usage
              because textures do not need to be replaced and reuploaded to the
              GPU&#39;s memory.</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">Making procedural waves To create waves on the ocean, a vertex
              shader is used. It calculates a y-offset based on the xz-position
              of the vertex. Normally you would use noise (e.g., Perlin noise),
              but here I am just using several overlaid sin functions.</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">Moving the boat with the waves To move the boat with the waves,
              the calculations from the vertex shader of the waves are also
              applied to the vertices of the boat. To rotate the boat so that it
              swims up and down the waves, an approximation of the slope of the
              current wave position is used to create a rotation matrix. All
              done in the vertex shader of the boat.</p></li> <li class="svelte-sk2pjj"><p class="svelte-sk2pjj">Coloring of the Water To color the water, the water&#39;s fragment
              shader uses the y-offset of the vertices. There are two
              interpolations used. The flat interpolation ensures that the low
              parts of the water are dark and the high parts are bright while
              creating a stylized low-poly look. To highlight the tops of the
              waves often having bright white foam in real life, a smooth
              interpolation is used. You can see the difference when observing
              the borders of the triangles. While you can see the borders within
              the low part of a wave, you can&#39;t see borders in the foam
              part. The foam appears uniform and smooth.</p></li></ul> <p class="svelte-sk2pjj">I highly recommend you also look at the code to see how much work is
          needed to do the most basic things most of us just take for granted
          when thinking of video games.</p> <h2 class="text-xl svelte-sk2pjj">Controls</h2> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">Input</th><th style="text-align:left">Action</th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>A & D</code></td><td style="text-align:left" class="svelte-sk2pjj">Move left and right</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>F</code></td><td style="text-align:left" class="svelte-sk2pjj">Cast / Reel in the line</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>C</code></td><td style="text-align:left" class="svelte-sk2pjj">Toggle freecam</td></tr></tbody></table> <p class="svelte-sk2pjj">Besides the default controls there is a freecam used while debugging
          which is controlled as follows:</p> <table class="svelte-sk2pjj"><thead class="svelte-sk2pjj"><tr><th style="text-align:left">Input</th><th style="text-align:left">Action</th></tr></thead><tbody><tr><td style="text-align:left" class="svelte-sk2pjj"><code>W, A, S, D</code></td><td style="text-align:left" class="svelte-sk2pjj">Fly in any direction</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>Q & E</code></td><td style="text-align:left" class="svelte-sk2pjj">Fly down and up</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>Mouse</code></td><td style="text-align:left" class="svelte-sk2pjj">Look around</td></tr><tr><td style="text-align:left" class="svelte-sk2pjj"><code>C</code></td><td style="text-align:left" class="svelte-sk2pjj">Toggle freecam</td></tr></tbody></table> <p class="svelte-sk2pjj">There is also a <b>highly experimental</b> feature:<br/> While in <b>freecam</b> you can aim at an object and press the <b>left mousebutton</b> to select an object. Then you can <b>hold shift</b> and <b>move the mouse</b> to move the object in the 3d
          scene. This does NOT work on the water plane because it's subdivided at
          runtime.</p></section></div> <hr/> <!></div></main>`);function mt(e,n){l(n,!1);let g=o(!1);navigator.gpu&&a(g,!0);let T=o(),E;C(async()=>{E=new tt(u(T)),E.startApp()}),y();var D=pt(),ee=s(D),O=s(ee),k=s(O);h(k,`alt`,`banner`);var A=i(k,4),j=i(s(A),2);b(A);var M=i(A,6),N=r(M),P=i(M,36),te=r(P),ne=i(P,40),re=r(ne),F=i(ne,8),ie=r(F),I=i(F,16);v(I,()=>`
      <pre><code class="lang-wgsl">
      <span class="hljs-meta">@compute</span> <span class="hljs-meta">@workgroup_size(64, 1, 1)</span>
      fn main(
          <span class="hljs-meta">@builtin(global_invocation_id)</span> global_id: vec3&lt;u32 &gt;
      ) {
              let total_points: u32 = uniforms.totalPoints;

          <span class="hljs-comment">// overdispatching protection</span>
          <span class="hljs-keyword">if</span> global_id.x &gt; total_points {
              <span class="hljs-keyword">return</span>;
          }

          <span class="hljs-comment">// do the calculations</span>
          ...

      }
</code></pre>`);var L=i(I,36);v(L,()=>`
      <pre><code class="lang-ts">
      <span class="hljs-keyword">const</span> device  = navigator.gpu.requestAdapter()?.requestDevice()!;
      ...
      <span class="hljs-keyword">const</span> layout  = device.createBindGroupLayout(<span class="hljs-meta">{...}</span>);
      <span class="hljs-keyword">const</span> buffer  = device.createBuffer(<span class="hljs-meta">{...}</span>);
      <span class="hljs-keyword">const</span> texture = device.createTexture(<span class="hljs-meta">{...}</span>)
</code></pre>
`);var ae=i(L,4);v(ae,()=>`
<pre><code class="lang-ts">
      <span class="hljs-keyword">const</span> <span class="hljs-built_in">buffer</span> = device.createBuffer({
          <span class="hljs-built_in">size</span>: <span class="hljs-number">64</span>,
          usage: GPUBufferUsage.UNIFORM,
          label: <span class="hljs-string">'Global Uniform Buffer'</span>
      });
</code></pre>
`);var oe=i(ae,16);v(oe,()=>`
<pre><code class="lang-ts">
      <span class="hljs-keyword">const</span> commandEncoder = device.createCommandEncoder();

      // renderpass <span class="hljs-keyword">with</span> all its configurations <span class="hljs-keyword">and</span> the draw call
      <span class="hljs-keyword">const</span> passEncoder = commandEncoder.beginRenderPass(<span class="hljs-meta">{...}</span>);
      passEncoder.setPipeline(<span class="hljs-meta">{...}</span>);
      passEncoder.setBindGroup(<span class="hljs-meta">{...}</span>);
      passEncoder.setVertexBuffer(<span class="hljs-meta">{...}</span>);
      passEncoder.draw(<span class="hljs-meta">{...}</span>);
      passEncoder.<span class="hljs-keyword">end</span>();

      <span class="hljs-keyword">const</span> commandBuffer = commandEncoder.finish();
      device.queue.submit([commandBuffer]);
</code></pre>
`);var se=i(oe,6);v(se,()=>`
    <pre><code class="lang-ts">
    <span class="hljs-keyword">async</span> <span class="hljs-function"><span class="hljs-keyword">function</span> <span class="hljs-title">setupWebGPU</span>(<span class="hljs-params"></span>) </span>{
        <span class="hljs-keyword">if</span> (!navigator.gpu) {
            <span class="hljs-keyword">return</span>;
        }

        <span class="hljs-keyword">const</span> canvas = <span class="hljs-built_in">document</span>.createElement(<span class="hljs-string">'canvas'</span>);
        <span class="hljs-keyword">const</span> context = canvas.getContext(<span class="hljs-string">'webgpu'</span>);

        <span class="hljs-keyword">const</span> adapter = <span class="hljs-keyword">await</span> navigator.gpu.requestAdapter();
        <span class="hljs-keyword">const</span> device = <span class="hljs-keyword">await</span> adapter.requestDevice();

        <span class="hljs-keyword">const</span> presentationFormat = navigator.gpu.getPreferredCanvasFormat();

        context.configure({
            device,
            <span class="hljs-attr">format</span>: presentationFormat,
        });

        <span class="hljs-comment">// record commands with commandEncoder</span>
        <span class="hljs-keyword">const</span> commandEncoder = device.createCommandEncoder();
        <span class="hljs-keyword">const</span> passEncoder = commandEncoder.beginRenderPass({
            <span class="hljs-attr">colorAttachments</span>: [{
                <span class="hljs-attr">view</span>: context.getCurrentTexture().createView(),
                <span class="hljs-attr">loadOp</span>: <span class="hljs-string">'clear'</span>, 
                <span class="hljs-attr">clearValue</span>: { <span class="hljs-attr">r</span>: <span class="hljs-number">0.1</span>, <span class="hljs-attr">g</span>: <span class="hljs-number">0.2</span>, <span class="hljs-attr">b</span>: <span class="hljs-number">0.8</span>, <span class="hljs-attr">a</span>: <span class="hljs-number">1.0</span> }, 
                <span class="hljs-attr">storeOp</span>: <span class="hljs-string">'store'</span>,
            }],
        });
        passEncoder.end();

        <span class="hljs-comment">// dispatch all recorded commands async to the GPU</span>
        <span class="hljs-keyword">const</span> commandBuffer = commandEncoder.finish();
        device.queue.submit([commandBuffer]);
    }
    </code></pre>
  `);var R=i(se,6);v(R,()=>`
      <pre><code class="lang-ts">
      function setupWebGL() {
          <span class="hljs-keyword">const</span> canvas = document.createElement('canvas');
          <span class="hljs-keyword">const</span> <span class="hljs-keyword">gl</span> = canvas.getContext('webgl2');

          <span class="hljs-keyword">if</span> (!<span class="hljs-keyword">gl</span>) {
              <span class="hljs-keyword">return</span>;
          }

          <span class="hljs-keyword">gl</span>.viewport(0, 0, canvas.width, canvas.height);
          <span class="hljs-keyword">gl</span>.clearColor(0.1, 0.2, 0.8, 1.0); 
          <span class="hljs-keyword">gl</span>.<span class="hljs-keyword">clear</span>(<span class="hljs-keyword">gl</span>.COLOR_BUFFER_BIT);
      }
</code></pre>
`);var z=i(R,8);v(z,()=>`
<pre><code class="lang-ts">
      <span class="hljs-comment">// WebGL</span>
      <span class="hljs-keyword">gl</span>.clearColor(0.1, 0.2, 0.8, 1.0); 
      <span class="hljs-keyword">gl</span>.<span class="hljs-keyword">clear</span>(<span class="hljs-keyword">gl</span>.COLOR_BUFFER_BIT);

      <span class="hljs-comment">// WebGPU</span>
      <span class="hljs-keyword">const</span> passEncoder = commandEncoder.beginRenderPass({
          colorAttachments: [{
              <span class="hljs-keyword">view</span>: context.getCurrentTexture().createView(),
              loadOp: '<span class="hljs-keyword">clear</span>', 
              clearValue: { r: 0.1, <span class="hljs-keyword">g</span>: 0.2, b: 0.8, a: 1.0 }, 
              storeOp: 'store',
          }],
      });
      passEncoder.end();
      device.queue.submit([commandEncoder.finish()]);
</code></pre>
`);var ce=i(z,12);v(ce,()=>`
<pre><code class="lang-wgsl">
      <span class="hljs-selector-tag">fn</span> <span class="hljs-selector-tag">countNeighbors</span>(<span class="hljs-attribute">x</span>: u32, <span class="hljs-attribute">y</span>: u32) <span class="hljs-selector-tag">-</span>&gt; <span class="hljs-selector-tag">u32</span> {
        <span class="hljs-selector-tag">return</span> <span class="hljs-selector-tag">getCell</span>(x - <span class="hljs-number">1</span>, y - <span class="hljs-number">1</span>) + <span class="hljs-selector-tag">getCell</span>(x, y - <span class="hljs-number">1</span>) + <span class="hljs-selector-tag">getCell</span>(x + <span class="hljs-number">1</span>, y - <span class="hljs-number">1</span>) + 
               <span class="hljs-selector-tag">getCell</span>(x - <span class="hljs-number">1</span>, y) +                         <span class="hljs-selector-tag">getCell</span>(x + <span class="hljs-number">1</span>, y) + 
               <span class="hljs-selector-tag">getCell</span>(x - <span class="hljs-number">1</span>, y + <span class="hljs-number">1</span>) + <span class="hljs-selector-tag">getCell</span>(x, y + <span class="hljs-number">1</span>) + <span class="hljs-selector-tag">getCell</span>(x + <span class="hljs-number">1</span>, y + <span class="hljs-number">1</span>);
      }
</code></pre>
`);var B=i(ce,16);v(B,()=>`
<pre><code class="lang-wgsl">
      <span class="hljs-variable">@group</span>(<span class="hljs-number">0</span>) <span class="hljs-variable">@binding</span>(<span class="hljs-number">0</span>) var&lt;storage, read&gt;       <span class="hljs-attribute">in_data  </span>: array&lt;f32&gt;;
      <span class="hljs-variable">@group</span>(<span class="hljs-number">0</span>) <span class="hljs-variable">@binding</span>(<span class="hljs-number">1</span>) var&lt;storage, read_write&gt; <span class="hljs-attribute">out_data </span>: array&lt;f32&gt;;
</code></pre>
`);var V=i(B,14);v(V,()=>`
      <pre><code class="lang-ts">
      <span class="hljs-keyword">import</span> triangleVertWGSL <span class="hljs-keyword">from</span> <span class="hljs-string">'./shaders/triangle.vert.wgsl'</span>;
      <span class="hljs-keyword">import</span> redFragWGSL <span class="hljs-keyword">from</span> <span class="hljs-string">'./shaders/red.frag.wgsl'</span>;

      <span class="hljs-comment">// --- 1. initialize the GPUDevice with a canvas context and a GPUAdapter ----</span>
      <span class="hljs-keyword">const</span> canvas = <span class="hljs-built_in">document</span>.querySelector(<span class="hljs-string">'canvas'</span>) <span class="hljs-keyword">as</span> HTMLCanvasElement;
      <span class="hljs-keyword">const</span> adapter = <span class="hljs-keyword">await</span> navigator.gpu?.requestAdapter();
      <span class="hljs-keyword">const</span> device = <span class="hljs-keyword">await</span> adapter?.requestDevice();
      <span class="hljs-keyword">const</span> context = canvas.getContext(<span class="hljs-string">'webgpu'</span>);

      <span class="hljs-keyword">const</span> devicePixelRatio = <span class="hljs-built_in">window</span>.devicePixelRatio;
      canvas.width = canvas.clientWidth * devicePixelRatio;
      canvas.height = canvas.clientHeight * devicePixelRatio;
      <span class="hljs-keyword">const</span> presentationFormat = navigator.gpu.getPreferredCanvasFormat();

      context.configure({
        device,
        <span class="hljs-attr">format</span>: presentationFormat,
      });

      <span class="hljs-comment">// ---- 2. Define data ----</span>
      <span class="hljs-comment">// data definition and GPUBuffer creation</span>
      <span class="hljs-keyword">let</span> triangle = <span class="hljs-keyword">new</span> <span class="hljs-built_in">Float32Array</span>([
           <span class="hljs-number">0.0</span>,  <span class="hljs-number">0.5</span>, 
          <span class="hljs-number">-0.5</span>, <span class="hljs-number">-0.5</span>, 
           <span class="hljs-number">0.5</span>, <span class="hljs-number">-0.5</span>, 
        ]);
      <span class="hljs-keyword">const</span> vertexBuffer = device.createBuffer({
          <span class="hljs-attr">size</span>:triangle.byteLength,
          <span class="hljs-attr">usage</span>: GPUBufferUsage.VERTEX | GPUBufferUsage.COPY_DST
      });

      <span class="hljs-comment">// write actual data into the buffer</span>
      <span class="hljs-keyword">new</span> <span class="hljs-built_in">Float32Array</span>(vertexBuffer.getMappedRange()).set(triangle);
      vertexBuffer.unmap();


      <span class="hljs-comment">// ---- 3. Renderpipeline Creation ----</span>
      <span class="hljs-comment">// create a renderpipeline with automatic layout detection</span>
      <span class="hljs-comment">// explicitly define the input of the vertex stage as a buffer of 2D float vectors</span>
      <span class="hljs-keyword">const</span> pipeline = device.createRenderPipeline({
        <span class="hljs-attr">layout</span>: <span class="hljs-string">'auto'</span>,
        <span class="hljs-attr">vertex</span>: {
          <span class="hljs-attr">module</span>: device.createShaderModule({
            <span class="hljs-attr">code</span>: triangleVertWGSL,
          }),
          <span class="hljs-attr">buffers</span>: [
              {
                  <span class="hljs-attr">arrayStride</span>: <span class="hljs-number">2</span>*<span class="hljs-number">4</span>,
                  <span class="hljs-attr">attributes</span>:[
                  {
                      <span class="hljs-attr">shaderLocation</span>:<span class="hljs-number">0</span>,
                      <span class="hljs-attr">offset</span>:<span class="hljs-number">0</span>,
                      <span class="hljs-attr">format</span>: <span class="hljs-string">'float32x2'</span>
                  }]
              }]
        },
        <span class="hljs-attr">fragment</span>: {
          <span class="hljs-attr">module</span>: device.createShaderModule({
            <span class="hljs-attr">code</span>: redFragWGSL,
          }),
          <span class="hljs-attr">targets</span>: [
            {
              <span class="hljs-attr">format</span>: presentationFormat,
            },
          ],
        },
        <span class="hljs-attr">primitive</span>: {
          <span class="hljs-attr">topology</span>: <span class="hljs-string">'triangle-list'</span>,
        },
      });

      <span class="hljs-comment">// ---- 4. Renderloop ----</span>

      <span class="hljs-comment">/**
       * This function is called each frame
       */</span>
      <span class="hljs-function"><span class="hljs-keyword">function</span> <span class="hljs-title">frame</span>(<span class="hljs-params"></span>) </span>{
        <span class="hljs-comment">// create a commandEncoder to collect all GPU commands for the current frame </span>
        <span class="hljs-keyword">const</span> commandEncoder = device.createCommandEncoder();
        <span class="hljs-keyword">const</span> textureView = context.getCurrentTexture().createView();

        <span class="hljs-comment">// create a descriptor to define how data is treated in the renderpass</span>
        <span class="hljs-keyword">const</span> renderPassDescriptor: GPURenderPassDescriptor = {
          <span class="hljs-attr">colorAttachments</span>: [
            {
              <span class="hljs-attr">view</span>: textureView,
              <span class="hljs-attr">clearValue</span>: [<span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>, <span class="hljs-number">0</span>], <span class="hljs-comment">// Clear to transparent</span>
              loadOp: <span class="hljs-string">'clear'</span>,
              <span class="hljs-attr">storeOp</span>: <span class="hljs-string">'store'</span>,
            },
          ],
        };

        <span class="hljs-comment">// start to record GPU commands</span>
        <span class="hljs-keyword">const</span> passEncoder = commandEncoder.beginRenderPass(renderPassDescriptor);
        <span class="hljs-comment">// set the pipeline which includes for example what shader the triangle should use</span>
        passEncoder.setPipeline(pipeline);
        <span class="hljs-comment">// draw one triangle from 3 vertecies </span>
        passEncoder.setVertexBuffer(<span class="hljs-number">0</span>, vertexBuffer);
        passEncoder.draw(<span class="hljs-number">3</span>);
        passEncoder.end();

        device.queue.submit([commandEncoder.finish()]);
        requestAnimationFrame(frame);
      }

      requestAnimationFrame(frame);
      </code></pre>
`);var H=i(V,4);v(H,()=>`
<pre><code class="lang-wgsl">
      <span class="hljs-comment">// the vertex function is executed for each vertex, in our case three times.</span>
      <span class="hljs-comment">// it takes a 2D vector and returns a 4D vector, normally there would be a converting step from world to camera space</span>
      <span class="hljs-variable">@vertex</span>
      fn main(
        <span class="hljs-variable">@location</span>(<span class="hljs-number">0</span>) <span class="hljs-attribute">position</span>: vec2f 
      ) -&gt; <span class="hljs-variable">@builtin</span>(position) vec4f {
        <span class="hljs-selector-tag">return</span> <span class="hljs-selector-tag">vec4f</span>(position, <span class="hljs-number">0.0</span>, <span class="hljs-number">1.0</span>);
      }

      <span class="hljs-comment">// the fragment function is executed for each pixel to be colored</span>
      <span class="hljs-comment">// here the color is RED (RGBA)</span>
      @<span class="hljs-selector-tag">fragment</span>
      <span class="hljs-selector-tag">fn</span> <span class="hljs-selector-tag">main</span>() <span class="hljs-selector-tag">-</span>&gt; @<span class="hljs-selector-tag">location</span>(<span class="hljs-number">0</span>) <span class="hljs-selector-tag">vec4f</span> {
        <span class="hljs-selector-tag">return</span> <span class="hljs-selector-tag">vec4f</span>(<span class="hljs-number">1.0</span>, <span class="hljs-number">0.0</span>, <span class="hljs-number">0.0</span>, <span class="hljs-number">1.0</span>);
      }
</code></pre>
`);var U=i(H,28);v(U,()=>`
<pre><code class="lang-ts">
      class PhysicsCalculationSystem {
        update(
          translates : Map&lt;number, TransformComponent&gt;,
          physicsBodies : Map&lt;number, PhysicsBodyComponent&gt;
        ){
          <span class="hljs-keyword">for</span>(<span class="hljs-built_in">var</span> [id, physicsBody] of physicsBodies) {
            <span class="hljs-built_in">let</span> <span class="hljs-built_in">translate</span> = translates.<span class="hljs-built_in">get</span>(id);

            <span class="hljs-keyword">if</span>(!<span class="hljs-built_in">translate</span>){
              continue;
            }

            <span class="hljs-built_in">translate</span>.<span class="hljs-built_in">position</span> = <span class="hljs-built_in">translate</span>.<span class="hljs-built_in">position</span> + physicsBody.velocity;
          }
        }
      }
</code></pre>
`);var W=i(U,12);v(W,()=>`
<pre><code class="lang-ts">
      <span class="hljs-class"><span class="hljs-keyword">class</span> <span class="hljs-title">MeshRenderComponent</span> </span>{
          material: Material;

          <span class="hljs-comment">// mesh data</span>
          meshVAO: GPUBuffer;
          vertexCount: number;

          <span class="hljs-comment">// indexed rendering </span>
          indexed: boolean
          indexBuffer: GPUBuffer | <span class="hljs-literal">null</span>;
          indexCount: number;

          <span class="hljs-keyword">constructor</span>(material: Material,
              meshVAO: GPUBuffer,
              vertexCount: number,
              indexed: boolean = <span class="hljs-literal">false</span>,
              indexBuffer: GPUBuffer | <span class="hljs-literal">null</span> = <span class="hljs-literal">null</span>,
              indexCount: number = <span class="hljs-number">0</span>) {

              <span class="hljs-keyword">this</span>.material = material;
              <span class="hljs-keyword">this</span>.meshVAO = meshVAO;
              <span class="hljs-keyword">this</span>.vertexCount = vertexCount;

              <span class="hljs-comment">// optional indexed rendering</span>
              <span class="hljs-keyword">this</span>.indexed = indexed;
              <span class="hljs-keyword">this</span>.indexBuffer = indexBuffer;
              <span class="hljs-keyword">this</span>.indexCount = indexCount;
          }
      }
      </code></pre>
`);var G=i(W,6);v(G,()=>`
<pre><code class="lang-ts">
      <span class="hljs-attribute">update(commandEncoder</span>: GPUCommandEncoder,
          <span class="hljs-attribute">instanceBuffer</span>: GPUBuffer,
          <span class="hljs-attribute">opaqueBatches</span>: RenderBatch[],
          <span class="hljs-attribute">currentTextureView</span>: GPUTextureView,
          <span class="hljs-attribute">dsAttachment</span>: GPURenderPassDepthStencilAttachment): void {

      <span class="pf">    const renderPassDescriptor: GPURenderPassDescriptor = {
              colorAttachments: [{
                  view: currentTextureView,
                  <span class="hljs-built_in">load</span>Op: 'clear',
                  storeOp: 'store',
                  clearValue: { r: <span class="hljs-number">0.1</span>, g: <span class="hljs-number">0.2</span>, b: <span class="hljs-number">0.3</span>, a: <span class="hljs-number">1.0</span> },
              }],

              depthStencilAttachment: {
                  view: dsAttachment.view,
                  stencilLoadOp: 'clear',
                  stencilStoreOp: 'store',
                  depthLoadOp: 'clear',
                  depthStoreOp: 'store',
                  depthClearValue: <span class="hljs-number">1.0</span>,
              },
          };

          const <span class="hljs-built_in">pass</span>Encoder = commandEncoder.beginRenderPass(renderPassDescriptor);

          <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>BindGroup(<span class="hljs-number">0</span>, this.<span class="hljs-keyword">global</span>BindGroup);

          // <span class="hljs-literal">all</span> batches
          <span class="hljs-keyword">for</span> (const batch of opaqueBatches) {

              if (batch.indexed &amp;&amp; batch.indexBuffer) {
                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>Pipeline(batch.pipeline);
                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>BindGroup(<span class="hljs-number">1</span>, batch.constantsBindGroup);

                  if (batch.textureBindGroup) {
                      <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>BindGroup(<span class="hljs-number">2</span>, batch.textureBindGroup);
                  }

                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>VertexBuffer(<span class="hljs-number">0</span>, batch.meshBuffer);
                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>VertexBuffer(<span class="hljs-number">1</span>, instanceBuffer);
                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>IndexBuffer(batch.indexBuffer, GPUIndexFormat.Uint32);

                  <span class="hljs-built_in">pass</span>Encoder.drawIndexed(batch.indexCount, batch.instanceCount, <span class="hljs-number">0</span>, batch.instanceOffset);
              }
              else {
                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>Pipeline(batch.pipeline);
                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>BindGroup(<span class="hljs-number">1</span>, batch.constantsBindGroup);

                  if (batch.textureBindGroup) {
                      <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>BindGroup(<span class="hljs-number">2</span>, batch.textureBindGroup);
                  }

                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>VertexBuffer(<span class="hljs-number">0</span>, batch.meshBuffer);
                  <span class="hljs-built_in">pass</span>Encoder.<span class="hljs-built_in">set</span>VertexBuffer(<span class="hljs-number">1</span>, instanceBuffer);

                  <span class="hljs-built_in">pass</span>Encoder.draw(batch.vertexCount, batch.instanceCount, <span class="hljs-number">0</span>, batch.instanceOffset);
              }
          }

          <span class="hljs-built_in">pass</span>Encoder.end();
      }</span>
</code></pre>
`);var K=i(G,18);v(K,()=>`
<pre><code class="lang-ts"><span class="hljs-comment">
      // ##### COMPUTE PASS #####</span>
      <span class="hljs-keyword">let</span> commandEncoder = <span class="hljs-keyword">this</span>.device.createCommandEncoder();
      <span class="hljs-keyword">const</span> computePass = commandEncoder.beginComputePass({
          <span class="hljs-attr">label</span>: <span class="hljs-string">'Quad Subdivision Compute Pass'</span>,
      });

      computePass.setPipeline(<span class="hljs-keyword">this</span>.computePipeline);
      computePass.setBindGroup(<span class="hljs-number">0</span>, bindGroup);

      <span class="hljs-comment">// dispatch enough threads to handle all points on the grid</span>
      <span class="hljs-keyword">const</span> workgroupSize = <span class="hljs-number">8</span>;
      <span class="hljs-keyword">const</span> dispatchX = <span class="hljs-built_in">Math</span>.ceil(<span class="hljs-keyword">this</span>.GRID_SIZE_X / workgroupSize);
      <span class="hljs-keyword">const</span> dispatchY = <span class="hljs-built_in">Math</span>.ceil(<span class="hljs-keyword">this</span>.GRID_SIZE_Y / workgroupSize);
      computePass.dispatchWorkgroups(dispatchX, dispatchY);
      computePass.end();
      <span class="hljs-comment">// ##### END COMPUTE PASS #####</span>

      commandEncoder.copyBufferToBuffer(
          <span class="hljs-keyword">this</span>.outputPointsBuffer,
          <span class="hljs-number">0</span>,
          <span class="hljs-keyword">this</span>.readbackPointsBuffer,
          <span class="hljs-number">0</span>,
          <span class="hljs-keyword">this</span>.readbackPointsBuffer.size
      );

      commandEncoder.copyBufferToBuffer(
          <span class="hljs-keyword">this</span>.outputIndexBuffer,
          <span class="hljs-number">0</span>,
          <span class="hljs-keyword">this</span>.readbackIndexBuffer,
          <span class="hljs-number">0</span>,
          <span class="hljs-keyword">this</span>.readbackIndexBuffer.size
      );

      <span class="hljs-keyword">this</span>.device.queue.submit([commandEncoder.finish()]);

      <span class="hljs-keyword">await</span> <span class="hljs-keyword">this</span>.readbackPointsBuffer.mapAsync(GPUMapMode.READ);
      <span class="hljs-keyword">await</span> <span class="hljs-keyword">this</span>.readbackIndexBuffer.mapAsync(GPUMapMode.READ);

      <span class="hljs-keyword">const</span> arrayBuffer = <span class="hljs-keyword">this</span>.readbackPointsBuffer.getMappedRange();
      <span class="hljs-keyword">const</span> arrayBufferIndex = <span class="hljs-keyword">this</span>.readbackIndexBuffer.getMappedRange();

      <span class="hljs-keyword">const</span> resultPoints = <span class="hljs-keyword">new</span> <span class="hljs-built_in">Float32Array</span>(arrayBuffer).slice();
      <span class="hljs-keyword">const</span> resultIndex = <span class="hljs-keyword">new</span> <span class="hljs-built_in">Uint32Array</span>(arrayBufferIndex).slice();

      <span class="hljs-keyword">this</span>.readbackPointsBuffer.unmap();
      <span class="hljs-keyword">this</span>.readbackIndexBuffer.unmap();
</code></pre>
`);var le=i(K,4),q=r(le),ue=i(le,4),de=r(ue),fe=i(ue,4),pe=r(fe);S(28),b(O);var me=i(O,4),J=e=>{var t=dt();d(e,t)},he=e=>{var t=ft(),n=i(c(t),6);x(n,e=>a(T,e),()=>u(T)),d(e,t)};m(me,e=>{u(g)?e(he,-1):e(J)}),b(ee),b(D),f(()=>{h(k,`src`,nt),_(N,`display: block; margin-left: auto; margin-right: auto; width: ${w.isMobile?`100%`:`80%`};`),h(N,`src`,rt),_(te,`display: block; margin-left: auto; margin-right: auto; width: ${w.isMobile?`100%`:`80%`};`),h(te,`src`,lt),_(re,`display: block; margin-left: auto; margin-right: auto; width: ${w.isMobile?`70%`:`30%`};`),h(re,`src`,ct),_(ie,`display: block; margin-left: auto; margin-right: auto; width: ${w.isMobile?`70%`:`30%`};`),h(ie,`src`,st),_(q,`display: block; margin-left: auto; margin-right: auto; width: ${w.isMobile?`100%`:`80%`};`),h(q,`src`,ot),_(de,`display: block; margin-left: auto; margin-right: auto; width: ${w.isMobile?`100%`:`80%`};`),h(de,`src`,at),_(pe,`display: block; margin-left: auto; margin-right: auto; width: ${w.isMobile?`100%`:`80%`};`),h(pe,`src`,it)}),t(`click`,j,()=>{document.getElementById(`playableDemo`)?.scrollIntoView()}),d(e,D),p()}g([`click`]);export{ut as n,mt as t};