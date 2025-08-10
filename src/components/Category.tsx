const Category = () => {
  const category = [
    {
      image_url:
        "//www.forever21.com/cdn/shop/files/tops_kicker.png?v=1753115468&width=400",
      name: "TOPS",
    },
    {
      image_url:
        "https://www.forever21.com/cdn/shop/files/470570-_WGA_shoes.png?v=1751999121&width=400",
      name: "SHOES",
    },
    {
      image_url:
        "https://www.forever21.com/cdn/shop/files/knits_kicker.png?v=1753115650&width=400",
      name: "KNITS",
    },
    {
      image_url:
        "https://www.forever21.com/cdn/shop/files/dress_kicker.png?v=1753115257&width=400",
      name: "DRESSES",
    },
  ];
  return (
    <div className="bg-white mt-10" id="category">
      <div className="max-w-[1650px] w-full mx-auto grid grid-cols-4 px-4 lg:px-6 xl:px-8 ">
        {category.map((item, index) => (
          <div
            key={index}
            className="w-[310px] h-[328px]  rounded-lgflex flex-col justify-center group items-center overflow-hidden"
          >
            <img
              className="w-full h-full object-cover transition-transform duration-1000 ease-in-out transform-gpu group-hover:scale-110 origin-center cursor-pointer"
              src={item.image_url}
              alt=""
            />
            <h2 className="mt-5 text-2xl">{item.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Category;
