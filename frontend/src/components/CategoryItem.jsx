import { Link } from "react-router-dom";

const CategoryItem = ({ category }) => {
	return (
		<div className="relative overflow-hidden h-96 w-full rounded-lg group shadow-lg">
			<Link to={"/category" + category.href}>
				<div className="w-full h-full cursor-pointer relative">
					{/* subtle dark gradient to ensure text legibility */}
					<div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.0) 0%, rgba(2,6,23,0.6) 70%)' }} />
					<img
						src={category.imageUrl}
						alt={category.name}
						className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:brightness-90"
						loading="lazy"
					/>
					{/* content panel */}
					<div className="absolute bottom-4 left-4 right-4 z-20 panel p-4 rounded-lg flex items-center justify-between">
						<div>
							<h3 className="text-2xl font-extrabold mb-1" style={{ color: 'var(--text)' }}>{category.name}</h3>
							<p className="text-sm" style={{ color: 'var(--muted)' }}>Explore {category.name}</p>
						</div>
						<span className="text-sm font-medium" style={{ background: 'linear-gradient(90deg,#06b6d4,#7c3aed)', WebkitBackgroundClip: 'text', color: 'transparent' }}>Browse</span>
					</div>
				</div>
			</Link>
		</div>
	);
};

export default CategoryItem;