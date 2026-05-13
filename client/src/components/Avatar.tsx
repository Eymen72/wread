interface AvatarProps {
  name: string;
  src?: string;
  size?: number;
}

export default function Avatar({ name, src, size = 80 }: AvatarProps) {
  const initial = name.charAt(0).toUpperCase();
  const bgColors = ['bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500', 'bg-teal-500'];
  const color = bgColors[name.length % bgColors.length];

  if (src) {
    return (
      <img
        src={src}
        alt="{{avatar}}"
        width={size}
        height={size}
        className="rounded-full object-cover border-2 border-gray-200"
      />
    );
  }

  return (
    <div
      className={`${color} text-white rounded-full flex items-center justify-center font-bold border-2 border-gray-200`}
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {initial}
    </div>
  );
}
