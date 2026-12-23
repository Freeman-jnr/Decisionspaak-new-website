import { useEffect, useRef } from 'react'

const DEFAULT_FRAG = `#version 300 es
precision highp float;
out vec4 O;
uniform float time;
uniform vec2 resolution;
#define FC gl_FragCoord.xy
#define R resolution
#define T time
#define S smoothstep
#define MN min(R.x,R.y)

void main() {
  vec2 uv=(FC-.5*R)/MN;
  vec3 col=vec3(0);
  float s=12., e=9e-4;
  col+=e/(sin(uv.x*s)*cos(uv.y*s));
  O=vec4(col,1.);
}`

const VERT_SRC = `#version 300 es
precision highp float;
in vec2 position;
void main(){ gl_Position = vec4(position, 0.0, 1.0); }
`

type Props = {
  fragmentSource?: string
  dprMax?: number
  className?: string
}

export function ShaderBackground({
  fragmentSource = DEFAULT_FRAG,
  dprMax = 2,
  className = '',
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2', {
      alpha: true,
      antialias: true,
    }) as WebGL2RenderingContext | null
    if (!gl) return

    const compile = (src: string, type: number) => {
      const sh = gl.createShader(type)!
      gl.shaderSource(sh, src)
      gl.compileShader(sh)
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        const info = gl.getShaderInfoLog(sh) || 'shader error'
        gl.deleteShader(sh)
        throw new Error(info)
      }
      return sh
    }

    let prog: WebGLProgram
    try {
      const v = compile(VERT_SRC, gl.VERTEX_SHADER)
      const f = compile(fragmentSource, gl.FRAGMENT_SHADER)
      prog = gl.createProgram()!
      gl.attachShader(prog, v)
      gl.attachShader(prog, f)
      gl.linkProgram(prog)
      gl.deleteShader(v)
      gl.deleteShader(f)
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        const info = gl.getProgramInfoLog(prog) || 'link error'
        gl.deleteProgram(prog)
        throw new Error(info)
      }
    } catch (e) {
      console.error(e)
      return
    }

    const verts = new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1])
    const buf = gl.createBuffer()!
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW)

    gl.useProgram(prog)
    const posLoc = gl.getAttribLocation(prog, 'position')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const uniTime = gl.getUniformLocation(prog, 'time')
    const uniRes = gl.getUniformLocation(prog, 'resolution')

    gl.clearColor(0, 0, 0, 1)

    const fit = () => {
      const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, dprMax))
      const rect = canvas.getBoundingClientRect()
      const W = Math.max(1, Math.floor(rect.width * dpr))
      const H = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W
        canvas.height = H
      }
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(canvas)
    window.addEventListener('resize', fit)

    let raf = 0
    const loop = (now: number) => {
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.useProgram(prog)
      gl.bindBuffer(gl.ARRAY_BUFFER, buf)
      if (uniRes) gl.uniform2f(uniRes, canvas.width, canvas.height)
      if (uniTime) gl.uniform1f(uniTime, now * 1e-3)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', fit)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
    }
  }, [fragmentSource, dprMax])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full block ${className}`}
    />
  )
}
