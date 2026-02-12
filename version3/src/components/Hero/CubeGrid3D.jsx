import { useMemo } from 'react'
import './CubeGrid3D.css'

function CubeGrid3D() {
  // Create a 4x4x4 grid of small cubes
  const cubes = useMemo(() => {
    const grid = []
    const size = 4
    for (let x = 0; x < size; x++) {
      for (let y = 0; y < size; y++) {
        for (let z = 0; z < size; z++) {
          grid.push({
            id: `${x}-${y}-${z}`,
            x,
            y,
            z,
            delay: (x + y + z) * 0.1,
          })
        }
      }
    }
    return grid
  }, [])

  return (
    <div className="cube-grid">
      <div className="cube-grid__scene">
        <div className="cube-grid__container">
          {cubes.map((cube) => (
            <div
              key={cube.id}
              className="cube-grid__cube"
              style={{
                '--x': cube.x,
                '--y': cube.y,
                '--z': cube.z,
                '--delay': `${cube.delay}s`,
              }}
            >
              <div className="cube-grid__cube-inner">
                <div className="cube-grid__face cube-grid__face--front" />
                <div className="cube-grid__face cube-grid__face--back" />
                <div className="cube-grid__face cube-grid__face--right" />
                <div className="cube-grid__face cube-grid__face--left" />
                <div className="cube-grid__face cube-grid__face--top" />
                <div className="cube-grid__face cube-grid__face--bottom" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CubeGrid3D

