const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('Начало добавления товаров...');

  // Товар 1: Мышь Logitech
  const product1 = await prisma.product.create({
    data: {
      name: 'Logitech G Pro X Superlight',
      description: 'Беспроводная игровая мышь с сенсором HERO 25K. Вес всего 63 грамма. Время автономной работы до 70 часов. Идеально подходит для киберспортсменов и профессиональных игроков.',
      price: 12990,
      category: 'Мыши',
      stock: 15,
      specifications: {
        brand: 'Logitech',
        model: 'G Pro X Superlight',
        sensor: 'HERO 25K',
        dpi: '100-25600',
        weight: '63г',
        connection: 'Беспроводная',
        battery: '70 часов',
        buttons: '5'
      },
      images: [
        'https://images.unsplash.com/photo-1527814050087-3793815479db?w=800',
        'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800'
      ],
      createdBy: {
        id: '1',
        name: 'Администратор'
      },
      rating: 5
    }
  });
  console.log('✅ Создан товар:', product1.name);

  // Товар 2: Клавиатура Razer
  const product2 = await prisma.product.create({
    data: {
      name: 'Razer BlackWidow V3 Pro',
      description: 'Механическая беспроводная клавиатура с переключателями Razer Green. RGB подсветка Razer Chroma. Поддержка беспроводного подключения 2.4 GHz и Bluetooth. Время автономной работы до 200 часов.',
      price: 15990,
      category: 'Клавиатуры',
      stock: 10,
      specifications: {
        brand: 'Razer',
        model: 'BlackWidow V3 Pro',
        switches: 'Razer Green Mechanical',
        backlight: 'RGB Chroma',
        connection: 'Беспроводная 2.4GHz / Bluetooth',
        battery: '200 часов',
        layout: 'Full-size',
        keys: '104'
      },
      images: [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
        'https://images.unsplash.com/photo-1595225476474-87563907a212?w=800'
      ],
      createdBy: {
        id: '1',
        name: 'Администратор'
      },
      rating: 5
    }
  });
  console.log('✅ Создан товар:', product2.name);

  // Товар 3: Наушники HyperX
  const product3 = await prisma.product.create({
    data: {
      name: 'HyperX Cloud II Wireless',
      description: 'Беспроводные игровые наушники с виртуальным объемным звуком 7.1. Время автономной работы до 30 часов. Съемный микрофон с шумоподавлением. Мягкие амбушюры с эффектом памяти.',
      price: 11990,
      category: 'Наушники',
      stock: 20,
      specifications: {
        brand: 'HyperX',
        model: 'Cloud II Wireless',
        type: 'Закрытые',
        connection: 'Беспроводная 2.4GHz',
        battery: '30 часов',
        microphone: 'Съемный с шумоподавлением',
        sound: '7.1 Surround Sound',
        drivers: '53мм'
      },
      images: [
        'https://images.unsplash.com/photo-1599669454699-248893623440?w=800',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800'
      ],
      createdBy: {
        id: '1',
        name: 'Администратор'
      },
      rating: 5
    }
  });
  console.log('✅ Создан товар:', product3.name);

  console.log('\n✅ Все товары успешно добавлены!');
  console.log(`Всего товаров: 3`);
}

main()
  .catch((e) => {
    console.error('❌ Ошибка:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
