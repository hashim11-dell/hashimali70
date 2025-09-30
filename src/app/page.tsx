import Image from "next/image";

const products = [
  { id: 1, name: "Football", image: "/foot.jpeg", price: "$30" },
  { id: 2, name: "Basketball", image: "/basbket.jpeg", price: "$25" },
  { id: 3, name: "Tennis Racket", image: "/tennis.jpeg", price: "$50" },
];

export default function HomePage() {
  return (
    <div>
      <section className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-4">Welcome to Sports Shop</h2>
        <p>We provide high-quality sports equipment for all your needs!</p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded shadow hover:shadow-lg transition">
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={200}
              className="rounded"
            />
            <h3 className="text-xl font-semibold mt-2">{product.name}</h3>
            <p className="text-blue-600 font-bold">{product.price}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
