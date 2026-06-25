import type { Item } from '../../types';
import ItemImage from './ItemImage';

interface ItemCardProps {
  item: Item;
  showName?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  highlighted?: boolean;
  hint?: string;
}

const SIZE_PX = { sm: 96, md: 192, lg: 288 };
const SIZE_CLASS = { sm: 'w-24 h-24', md: 'w-48 h-48', lg: 'w-72 h-72' };

export default function ItemCard({
  item, showName = false, size = 'md', onClick, highlighted = false, hint,
}: ItemCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-2xl shadow-md p-2 transition-all duration-200
        ${highlighted ? 'ring-4 ring-primary-400 shadow-lg scale-105' : ''}
        ${onClick ? 'cursor-pointer hover:shadow-lg hover:scale-[1.02]' : ''}`}
    >
      <div className={`${SIZE_CLASS[size]} mx-auto relative`}>
        <ItemImage
          name={item.name}
          category={item.category}
          size={SIZE_PX[size]}
          className="w-full h-full"
          imageFiles={item.imageFiles}
        />

        {hint && (
          <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-center py-1 text-xs z-20 rounded-b-2xl">
            {hint}
          </div>
        )}
      </div>

      {showName && (
        <div className="mt-2 text-center">
          <p className="font-semibold text-gray-800">{item.name}</p>
          <p className="text-xs text-gray-500 mt-0.5">{item.description}</p>
        </div>
      )}
    </div>
  );
}
