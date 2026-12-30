/** One small line drawing per project, on a 64 by 64 grid. */
const icons: Record<string, string[]> = {
  'RFID Access Gate': ['M6 16H38V48H6Z', 'M12 24H22V34H12Z', 'M12 41H32', 'M44 24C48 29 48 35 44 40', 'M51 18C58 27 58 37 51 46'],
  'IoT Energy Meter': ['M8 6H56V58H8Z', 'M14 12H50V34H14Z', 'M18 23C22 13 26 13 32 23S42 33 46 23', 'M18 46H26', 'M34 46H46'],
  SafeDoseNG: ['M14 34L34 14A11.3 11.3 0 0 1 50 30L30 50A11.3 11.3 0 0 1 14 34Z', 'M24 24L40 40', 'M36 20L40 17', 'M48 46V58', 'M42 52H54'],
  'Claude–Blender Add-on': ['M4 10H26V26H4Z', 'M9 18H21', 'M15 26V44H34', 'M46 30L58 37V51L46 58L34 51V37Z', 'M34 37L46 44L58 37', 'M46 44V58'],
  'Voxel Builder': ['M32 4L46 12V28L32 36L18 28V12Z', 'M18 12L32 20L46 12', 'M32 20V36', 'M18 28L4 36V52L18 60L32 52V36', 'M46 28L60 36V52L46 60L32 52', 'M4 36L18 44L32 36L46 44L60 36', 'M18 44V60', 'M46 44V60'],
  'Food Runs': ['M6 34H58C58 47 48 54 32 54S6 47 6 34Z', 'M22 58H42', 'M22 26C18 20 26 16 22 8', 'M32 26C28 20 36 16 32 8', 'M42 26C38 20 46 16 42 8'],
  'Task Manager App': ['M18 4H46V60H18Z', 'M23 18L26 21L31 15', 'M35 18H41', 'M23 32L26 35L31 29', 'M35 32H41', 'M24 46H41'],
  'Cake Website': ['M8 34H56V56H8Z', 'M8 42C14 50 18 50 24 42S34 50 40 42S50 50 56 42', 'M16 34V22H48V34', 'M32 22V12', 'M32 12C28 8 32 6 32 3C34 6 36 8 32 12Z'],
  'Portfolio Website': ['M4 10H60V54H4Z', 'M4 20H60', 'M9 15H15', 'M12 28H32V46H12Z', 'M39 30H53', 'M39 37H53', 'M39 44H47'],
};

export default function ProjectIcon({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="icon-draw size-20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      {icons[title]?.map(d => <path key={d} d={d} pathLength="1" />)}
    </svg>
  );
}
