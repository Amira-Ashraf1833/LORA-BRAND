       
      // ✅ البيانات الثابتة للمنتجات (تم تحديثها وفقاً لقائمة الأسعار)
        // ----------------------------------
        const productsData = [
            // --- HAIR CARE (العناية بالشعر) ---
            { id: 'p1', title: 'شامبو الكافيار والبروتين والشيا', price: 220.00, desc: 'تركيبة فاخرة لترميم وتغذية الشعر التالف والجاف بعمق.', longDesc: 'شامبو مركز غني بمستخلصات الكافيار والبروتين وزبدة الشيا. يعمل على إعادة بناء ألياف الشعر، تعزيز مرونته، والحد من التقصف. مناسب للشعر الذي خضع للعلاجات الكيميائية.', category: 'شعر', img: './images/شامبو الكافياروالارز.jpg', isFavorite: false },
            { id: 'p2', title: 'سيروم الحشيش لتطويل وتكثيف الشعر', price: 250.00, desc: 'تركيبة قوية من مستخلصات الحشيش الطبيعية لتحفيز نمو الشعر وملء الفراغات.', longDesc: 'سيروم علاجي يغذي فروة الرأس بعمق وينشط البصيلات الخاملة، مما يزيد من معدل نمو الشعر وكثافته. يقلل التساقط ويمنح الشعر ملمساً ناعماً وصحياً.', category: 'شعر', img: './images/سيرم الحشيش.jpg', isFavorite: false },
            { id: 'p3', title: 'سيروم الارجان لترطيب وتغذية الشعر', price: 250.00, desc: 'زيت الأرغان المغربي النقي لترطيب عميق وحماية من التلف الحراري.', longDesc: 'زيت أرغان عضوي 100%، غني بفيتامين E ومضادات الأكسدة. يعالج جفاف الشعر ويمنحه لمعاناً فورياً دون ترك ملمس دهني، كما يحمي الأطراف المتقصفة.', category: 'شعر', img: './images/سيرم الارجان للشعر.jpg', isFavorite: false },
            { id: 'p4', title: 'كريم النخاع والبروتين والشيا والارجان', price: 120.00, desc: 'كريم معالج ومغذي للشعر الجاف والمتضرر، يقلل من التجعد والنفشة.', longDesc: 'تركيبة غنية تدمج قوة النخاع والبروتين وزبدة الشيا وزيت الأرغان. يعمل كماسك عميق أو كريم تسريح يومي لترطيب الشعر بعمق وإعادة بناء بنيته الداخلية.', category: 'شعر', img: './images/كريم النخاع والبروتين والشيا والارجان.jpg', isFavorite: false },
            { id: 'p5', title: 'هير ماسك الشيا والارجان', price: 80.00, desc: 'ماسك ترطيب مكثف يعيد الحيوية والنعومة للشعر المجهد والمُعالج.', longDesc: 'ماسك أسبوعي بزبدة الشيا وزيت الأرغان. يغذي ويرطب الشعر بعمق، ويجعل عملية فك التشابك أسهل. مناسب لجميع أنواع الشعر خاصة الكيرلي والجاف.', category: 'شعر', img: './images/هير ماسك الشيا والارجان.jpg', isFavorite: false },
            { id: 'p6', title: 'مجموعة الزيوت الهندية الاصلية للشعر', price: 150.00, desc: 'مزيج زيوت تقليدي لتحفيز النمو وزيادة كثافة الشعر.', longDesc: 'توليفة من الزيوت الهندية العضوية المعروفة بخصائصها المغذية والمقوية للبصيلات. تستخدم كحمام زيت أسبوعي لتعزيز قوة الشعر وتقليل تساقطه الموسمي.', category: 'شعر', img: './images/مجموعه الزيوت الهندية.jpg', isFavorite: false },
            

            // --- BODY CARE (العناية بالجسم) ---
            { id: 'b1', title: 'ديودرنت مزيل عرق', price: 60.00, desc: 'مزيل عرق طبيعي يحمي من الروائح لمدة 24 ساعة دون سد المسام.', longDesc: 'تركيبة خالية من الألومنيوم والبارابين. يوفر حماية فعالة وطويلة الأمد من التعرق والرائحة، مع الحفاظ على توازن البشرة الحساسة تحت الإبط.', category: 'جسم', img: './images/ديورنت مزيل عرق.jpg', isFavorite: false },
            { id: 'b2', title: 'بدي باتر اوليمبيا تعطر وترطيب الجسم', price: 60.00, desc: 'زبدة جسم فاخرة برائحة أوليمبيا الساحرة وترطيب عميق يدوم طويلاً.', longDesc: 'زبدة غنية بقوام كريمي سريع الذوبان، ترطب البشرة الجافة وتتركها ناعمة ومشرقة مع عطر فواح ومثبت مستوحى من عطر أوليمبيا الشهير.', category: 'جسم', img: './images/body butter اوليمبيا.jpg', isFavorite: false },
            { id: 'b3', title: 'بكينى بالم ترطيب وتعطير وتفتيح', price: 50.00, desc: 'بلسم متخصص للعناية بالمنطقة الحساسة، يرطب ويفتح لون البشرة.', longDesc: 'بلسم بيكيني بتركيبة لطيفة تحتوي على مواد مفتحة ومهدئة للبشرة. يساعد على تقليل التصبغات والاحمرار، مع توفير ترطيب فعال ورائحة خفيفة ومنعشة.', category: 'جسم', img: './images/بكيني بالم.jpg', isFavorite: false },
            { id: 'b4', title: 'ليب بالم ترطيب وتوريد للشفاه', price: 30.00, desc: 'مرطب شفاه غني يمنح الشفاه لوناً وردياً طبيعياً وترطيباً مثالياً.', longDesc: 'بلسم شفاه بزبدة الكاكاو والزيوت الطبيعية. يعالج التشققات والجفاف، ويمنح الشفاه مظهراً ممتلئاً وصحياً مع توريد خفيف وطبيعي يدوم لساعات.', category: 'جسم', img: './images/ليب بالم ترطيب وتوريد شفاه.jpg', isFavorite: false },
            { id: 'b5', title: 'سيروم وماسكرا الريدنسيل لتطويل وتكثيف الرموش والحواجب', price: 250.00, desc: 'سيروم ثنائي المفعول بتقنية الريدنسيل لرموش وحواجب أكثر كثافة وطولاً.', longDesc: 'تركيبة متطورة تحتوي على مركب Redensyl™ الذي يحفز خلايا البصيلات. يعزز نمو الرموش والحواجب ويمنع تساقطها، مما يمنحك نظرة أكثر جاذبية وعمقاً.', category: 'جسم', img: './images/سيرم الريدنسيل.jpg', isFavorite: false },

            // --- SKIN CARE (العناية بالبشرة) ---
            { id: 's1', title: 'صابونة الفحم وزيت شجرة الشاي', price: 100.00, desc: 'تنظيف عميق للمسام، مثالية للبشرة الدهنية والمعرضة لحب الشباب.', longDesc: 'صابونة طبيعية تحتوي على الفحم المنشط لامتصاص السموم والزيوت الزائدة، وزيت شجرة الشاي المعروف بخصائصه المضادة للبكتيريا. تقلل من ظهور البثور والرؤوس السوداء.', category: 'بشرة', img: './images/صابونة الفحم وزيت الشاي.jpg', isFavorite: false },
            { id: 's2', title: 'سيروم الفا اربيوتين وفيتامين سي', price: 250.00, desc: 'مزيج فعال لتفتيح البشرة وتقليل التصبغات والبقع الداكنة.', longDesc: 'يجمع هذا السيروم بين قوة الألفا أربوتين (لتثبيط الميلانين) وفيتامين سي (لمقاومة الأكسدة). يمنح البشرة إشراقة ويساعد في توحيد اللون بشكل ملحوظ.', category: 'بشرة', img: './images/سيرم الالفا اربيوتين.jpg', isFavorite: false },
            { id: 's3', title: 'سيروم الهيالورونيك والكولاجين', price: 250.00, desc: 'ترطيب عميق ومقاومة لعلامات التقدم في السن وتحسين مرونة الجلد.', longDesc: 'سيروم مكثف يحتوي على تركيز عالٍ من حمض الهيالورونيك لشد البشرة وتقليل الخطوط الدقيقة، والكولاجين البحري لدعم مرونة وامتلاء البشرة.', category: 'بشرة', img: './images/سيرم الهيالورنيك و الكولاجين.jpg', isFavorite: false },
            { id: 's4', title: 'ماسك المارشيمالو تفتيح ونضارة', price: 60.00, desc: 'قناع سريع المفعول لإزالة التعب والبهتان ومنح البشرة نضارة فورية.', longDesc: 'قناع غني بمركبات المغنيسيوم التي تحفز تجديد الخلايا وتمد البشرة بالطاقة، مما يقلل من مظهر الإجهاد ويترك البشرة متألقة ومشرقة.', category: 'بشرة', img: './images/ماسك المارشميمالو.jpg', isFavorite: false },
            { id: 's5', title: 'ماسك الساليسيليك اسيد والنياسيناميد', price: 60.00, desc: 'قناع علاجي للمسام الواسعة والحبوب، ينظم إفراز الدهون.', longDesc: 'تركيبة قوية من حمض الساليسيليك (BHA) لاختراق المسام وتنظيفها، والنياسيناميد لتقليل مظهرها وتحسين حاجز البشرة. مثالي للبشرة المختلطة والدهنية.', category: 'بشرة', img: './images/ماسك الساليسيليك اسيد.jpg', isFavorite: false },
            { id: 's6', title: 'ماسك الديتوكس والشاي الاخضر والاعشاب البحرية', price: 60.00, desc: 'قناع ديتوكس طبيعي لتنقية البشرة من آثار التلوث والشوائب.', longDesc: 'قناع طيني غني بمضادات الأكسدة من الشاي الأخضر والمعادن من الأعشاب البحرية. ينظف البشرة بعمق، يهدئها، ويعيد لها توازنها الطبيعي.', category: 'بشرة', img: './images/ماسك الديوتكس.jpg', isFavorite: false },
        ];


        // ----------------------------------
        // ✅ دوال المفضلة وسلة المشتريات وإدارة الـ DOM
        // ----------------------------------

        // بيانات وهمية مؤقتة للمفضلة والسلة
        let currentFavorites = []; 
        let currentCart = [];
        
        // دالة تحديث عداد شريط التنقل (عامة)
        function updateCounter(elementId, count) {
            const countElement = document.getElementById(elementId);
            if (countElement) {
                countElement.textContent = count.toString();
            }
        }

        // دالة تحديث كافة القوائم والعدادات (بما أننا لا نستخدم Firestore)
        function updateUI() {
            updateCounter('favorites-count', currentFavorites.length);
            renderFavoritesList(currentFavorites);
            
            updateCounter('cart-count', currentCart.length);
            renderCartList(currentCart);

            // تحديث حالة أيقونات المفضلة على بطاقات المنتجات
            productsData.forEach(product => {
                const isFav = currentFavorites.some(fav => fav.id === product.id);
                const button = document.querySelector(`.product-card[data-product-id="${product.id}"] .add-to-favorite i`);
                if (button) {
                    if (isFav) {
                        button.classList.replace('far', 'fas');
                        button.closest('.add-to-favorite').classList.add('text-red-500');
                    } else {
                        button.classList.replace('fas', 'far');
                        button.closest('.add-to-favorite').classList.remove('text-red-500');
                    }
                }
            });
        }

        // دالة وهمية لإضافة منتج إلى سلة المشتريات (تحديث الذاكرة فقط)
        function addToCart(productId) {
            // الآن نستخدم مصفوفة المنتجات الثابتة بدلاً من استخلاصها من DOM
            const product = productsData.find(p => p.id === productId);

            if (!product) {
                console.error('Product not found for ID:', productId);
                return;
            }

            // التحقق مما إذا كان المنتج موجوداً بالفعل في السلة
            const existingItemIndex = currentCart.findIndex(item => item.id === productId);

            if (existingItemIndex !== -1) {
                // زيادة الكمية إذا كان موجوداً
                currentCart[existingItemIndex].quantity += 1;
            } else {
                // إضافة المنتج الجديد
                currentCart.push({ 
                    id: productId, 
                    title: product.title, 
                    price: product.price, 
                    imageUrl: product.img, 
                    quantity: 1 
                });
            }

            console.log(`Product ${productId} added/updated in cart.`);
            updateUI();
            showCartModal(); // فتح السلة بعد الإضافة
        }

        // دالة لتصيير (Rendering) قائمة سلة المشتريات في Modal
        function renderCartList(cart) {
            const listContainer = document.getElementById('cart-items-list');
            const totalElement = document.getElementById('cart-total');
            const emptyMessage = document.getElementById('empty-cart');
            listContainer.innerHTML = ''; // مسح المحتوى القديم

            let total = 0;

            if (cart.length === 0) {
                emptyMessage.classList.remove('hidden');
                listContainer.appendChild(emptyMessage);
                totalElement.textContent = '0.00 ج.م';
                return;
            }

            emptyMessage.classList.add('hidden');

            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                total += itemTotal;

                const itemDiv = document.createElement('div');
                itemDiv.className = 'flex items-center space-x-4 space-x-reverse bg-gray-50 p-4 rounded-lg shadow-sm border-r-4 border-accent-color';
                itemDiv.innerHTML = `
                    <img src="${item.imageUrl}" alt="${item.title}" class="w-16 h-16 object-cover rounded-md flex-shrink-0">
                    <div class="flex-grow">
                        <p class="font-semibold text-text-dark text-lg">${item.title}</p>
                        <p class="text-gray-600 text-sm">${item.price.toFixed(2)} ج.م × ${item.quantity}</p>
                    </div>
                    <div class="flex flex-col items-end space-y-1 flex-shrink-0">
                        <p class="text-lg font-bold text-primary-color">${itemTotal.toFixed(2)} ج.م</p>
                        <div class="flex items-center space-x-2 space-x-reverse">
                            <button data-id="${item.id}" data-action="decrease" class="cart-quantity-btn text-sm bg-gray-200 text-gray-700 w-6 h-6 rounded-full hover:bg-gray-300 transition-colors">-</button>
                            <span class="text-sm font-medium">${item.quantity}</span>
                            <button data-id="${item.id}" data-action="increase" class="cart-quantity-btn text-sm bg-gray-200 text-gray-700 w-6 h-6 rounded-full hover:bg-gray-300 transition-colors">+</button>
                            <button data-id="${item.id}" data-action="remove" class="cart-quantity-btn text-red-400 hover:text-red-600 transition-colors text-lg ml-2">
                                <i class="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                `;
                listContainer.appendChild(itemDiv);
            });
            
            totalElement.textContent = `${total.toFixed(2)} ج.م`;
            
            // إضافة مستمعي أحداث لأزرار التحكم بالكمية
            listContainer.querySelectorAll('.cart-quantity-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = e.currentTarget.dataset.id;
                    const action = e.currentTarget.dataset.action;
                    updateCartItemQuantity(productId, action); 
                });
            });
        }
        
        // دالة تحديث كمية منتج في السلة (أو إزالته) - تحديث الذاكرة فقط
        function updateCartItemQuantity(productId, action) {
            const itemIndex = currentCart.findIndex(item => item.id === productId);

            if (itemIndex === -1) return;

            if (action === 'increase') {
                currentCart[itemIndex].quantity += 1;
            } else if (action === 'decrease') {
                currentCart[itemIndex].quantity -= 1;
            } else if (action === 'remove') {
                currentCart[itemIndex].quantity = 0; // سيؤدي هذا إلى إزالته في الخطوة التالية
            }

            // فلترة المنتجات لإزالة التي كميتها صفر
            currentCart = currentCart.filter(item => item.quantity > 0);

            console.log(`Cart item ${productId} updated/removed.`);
            updateUI(); // تحديث الواجهة بعد التعديل
        }


        // دالة إضافة/إزالة المنتج من المفضلة - تحديث الذاكرة فقط
        function toggleFavorite(productId) {
            // Find the product in the local data (optional, but good practice)
            const product = productsData.find(p => p.id === productId);
            if (!product) return;

            const favIndex = currentFavorites.findIndex(item => item.id === productId);
            const isCurrentlyFavorite = favIndex !== -1;

            if (isCurrentlyFavorite) {
                // إزالة المنتج
                currentFavorites.splice(favIndex, 1);
            } else {
                // إضافة المنتج (نستخدم بيانات المصفوفة الثابتة)
                currentFavorites.push({ 
                    id: product.id, 
                    title: product.title, 
                    price: product.price.toFixed(2) + 'ج.م', 
                    imageUrl: product.img 
                });
            }

            console.log(`Product ${productId} Toggled. Is Favorite: ${!isCurrentlyFavorite}`);
            updateUI(); // تحديث الواجهة لتنعكس التغييرات على البطاقة والعداد
        }


        // دالة لتصيير (Rendering) قائمة المفضلة في Modal
        function renderFavoritesList(favorites) {
            const listContainer = document.getElementById('favorites-list');
            const emptyMessage = document.getElementById('empty-favorites');
            listContainer.innerHTML = ''; // مسح المحتوى القديم

            if (favorites.length === 0) {
                emptyMessage.classList.remove('hidden');
                listContainer.appendChild(emptyMessage);
                return;
            }

            emptyMessage.classList.add('hidden');

            favorites.forEach(item => {
                const itemDiv = document.createElement('div');
                itemDiv.className = 'flex items-center space-x-4 space-x-reverse bg-gray-50 p-3 rounded-lg shadow-sm border-r-4 border-red-500';
                itemDiv.innerHTML = `
                    <img src="${item.imageUrl}" alt="${item.title}" class="w-16 h-16 object-cover rounded-md">
                    <div class="flex-grow">
                        <p class="font-semibold text-text-dark">${item.title}</p>
                        <p class="text-accent-color font-bold">${item.price}</p>
                    </div>
                    <button data-id="${item.id}" aria-label="إزالة من المفضلة" class="remove-favorite text-red-400 hover:text-red-600 transition-colors text-xl">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                `;
                listContainer.appendChild(itemDiv);
            });
            
            // إضافة مستمعي أحداث لحذف المنتجات من داخل الـ Modal
            listContainer.querySelectorAll('.remove-favorite').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = e.currentTarget.dataset.id;
                    toggleFavorite(productId); // الإزالة تتم داخل toggleFavorite
                });
            });
        }
        
        // ----------------------------------
        // ✅ دالة تصيير قسم المنتجات (الـ 20 منتج)
        // ----------------------------------
        function renderProductsSection() {
            const appContent = document.getElementById('app-content');
            appContent.innerHTML = `
                <section id="products-section" class="container mx-auto px-4 py-12 animated-element" data-delay="0s">
                    <h2 class="text-4xl font-bold text-center text-primary-color mb-10 border-b-4 border-secondary-color inline-block mx-auto pb-2">
                        منتجاتنا المميزة
                    </h2>
                    
                    <div class="flex justify-center space-x-4 space-x-reverse mb-8">
                        <button class="filter-btn text-lg px-4 py-2 rounded-full bg-primary-color text-white hover:bg-accent-color transition duration-300">الكل</button>
                        <button class="filter-btn text-lg px-4 py-2 rounded-full bg-gray-200 text-text-dark hover:bg-gray-300 transition duration-300" data-filter="شعر">العناية بالشعر</button>
                        <button class="filter-btn text-lg px-4 py-2 rounded-full bg-gray-200 text-text-dark hover:bg-gray-300 transition duration-300" data-filter="بشرة">العناية بالبشرة</button>
                        <button class="filter-btn text-lg px-4 py-2 rounded-full bg-gray-200 text-text-dark hover:bg-gray-300 transition duration-300" data-filter="جسم">العناية بالجسم</button>
                    </div>

                    <div id="products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-8">
                        ${productsData.map(product => `
                            <div class="product-card bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 p-4 flex flex-col justify-between animated-element" data-product-id="${product.id}" data-category="${product.category}" data-delay="0.1s">
                                <div class="relative mb-4">
                                    <img src="${product.img}" alt="${product.title}" loading="lazy"  class="w-full h-48 object-cover rounded-lg">

                                    <button data-product-id="${product.id}" aria-label="أضف للمفضلة" class="add-to-favorite absolute top-2 right-2 text-2xl text-gray-300 hover:text-red-500 transition-colors duration-300 p-2 bg-white rounded-full shadow-md z-10">
                                        <i class="far fa-heart"></i>
                                    </button>
                                </div>

                                <div class="flex flex-col flex-grow product-info-area">
                                    <h3 class="text-xl font-bold text-text-dark mb-1">${product.title}</h3>
                                    <p class="text-sm text-gray-500 mb-3 flex-grow">${product.desc}</p>
                                    
                                    <div class="flex justify-between items-center mt-auto mb-4">
                                        <span class="text-2xl font-extrabold text-accent-color">${product.price.toFixed(2)} ج.م</span>
                                        <span class="text-xs text-gray-400 border border-gray-300 rounded-full px-2 py-0.5">${product.category}</span>
                                    </div>
                                    
                                    <button data-product-id="${product.id}" class="add-to-cart-btn w-full bg-primary-color text-white text-lg font-semibold py-2 rounded-lg hover:bg-secondary-color transition duration-300 transform hover:scale-[1.02] z-10">
                                        <i class="fas fa-cart-plus ml-2"></i> أضف للسلة
                                    </button>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </section>
            `;
            // إعادة تطبيق مستمعي الأحداث بعد تصيير الـ HTML
            attachProductEventListeners();
        }

        // ----------------------------------
        // ✅ دوال إدارة الـ Modals
        // ----------------------------------
        
        // دالة فتح Modal عامة
        function showModal(modalId, contentId) {
            document.getElementById(modalId).classList.remove('hidden');
            document.getElementById(modalId).classList.add('flex');
            document.body.style.overflow = 'hidden'; // منع التمرير في الخلفية
            // تأثير الظهور
            setTimeout(() => {
                document.getElementById(contentId).classList.remove('scale-95', 'opacity-0');
                document.getElementById(contentId).classList.add('scale-100', 'opacity-100');
            }, 10);
        }

        // دالة إغلاق Modal عامة
        function hideModal(modalId, contentId) {
            // تأثير الإخفاء
            document.getElementById(contentId).classList.remove('scale-100', 'opacity-100');
            document.getElementById(contentId).classList.add('scale-95', 'opacity-0');

            setTimeout(() => {
                document.getElementById(modalId).classList.remove('flex');
                document.getElementById(modalId).classList.add('hidden');
                document.body.style.overflow = ''; // إعادة التمرير
            }, 300); // يتوافق مع مدة الانتقال في CSS
        }
        
        // دوال سلة المشتريات
        window.showCartModal = () => showModal('cart-modal', 'cart-content');
        window.hideCartModal = () => hideModal('cart-modal', 'cart-content');

        // دوال المفضلة
        window.showFavoritesModal = () => showModal('favorites-modal', 'favorites-content');
        window.hideFavoritesModal = () => hideModal('favorites-modal', 'favorites-content');
        
        // دوال تسجيل الدخول
        window.showLoginModal = () => showModal('login-modal', 'login-content');
        window.hideLoginModal = () => hideModal('login-modal', 'login-content');

        // دوال إنشاء الحساب
        window.showRegisterModal = () => showModal('register-modal', 'register-content');
        window.hideRegisterModal = () => hideModal('register-modal', 'register-content');

        // دوال تفاصيل المنتج
        window.showProductDetailModal = (productId) => {
            const product = productsData.find(p => p.id === productId);
            if (!product) return;

            const modalContent = document.getElementById('product-detail-content');
            modalContent.innerHTML = `
                <div class="flex justify-between items-start border-b pb-3 mb-4">
                    <h3 class="text-3xl font-bold text-primary-color">${product.title}</h3>
                    <button aria-label="إغلاق" onclick="hideProductDetailModal()" class="text-gray-500 hover:text-red-500 text-3xl transition-colors duration-300">&times;</button>
                </div>
                
                <div class="grid md:grid-cols-2 gap-8">
                    <div class="md:col-span-1">
                        <img src="${product.img}" alt="${product.title}" class="w-full max-h-96 object-contain rounded-lg shadow-lg border border-gray-200">
                    </div>
                    
                    <div class="md:col-span-1 flex flex-col justify-between">
                        <div>
                            <p class="text-sm text-gray-500 mb-2 border-b pb-2">
                                <span class="font-semibold text-text-dark">الفئة:</span> ${product.category}
                            </p>
                            
                            <p class="text-text-dark text-lg mb-4 leading-relaxed">${product.longDesc}</p>
                            
                            <ul class="list-disc list-inside space-y-2 text-gray-700 text-base mb-6 bg-background-light p-4 rounded-lg border-l-4 border-accent-color">
                                <li>خالٍ من البارابين والسلفات.</li>
                                <li>مكونات طبيعية وعضوية 100%.</li>
                                <li>مناسب لـ ${product.category === 'شعر' ? 'جميع أنواع الشعر' : 'البشرة الحساسة'}.</li>
                            </ul>
                        </div>
                        
                        <div class="mt-auto pt-4 border-t border-dashed flex justify-between items-center flex-wrap gap-4">
                            <span class="text-4xl font-extrabold text-accent-color">${product.price.toFixed(2)} ج.م</span>
                            
                            <button data-product-id="${product.id}" class="add-to-cart-btn-modal flex items-center bg-primary-color text-white text-xl font-bold py-3 px-6 rounded-lg hover:bg-secondary-color transition duration-300 transform hover:-translate-y-0.5 shadow-lg">
                                <i class="fas fa-cart-plus ml-3"></i> أضف للسلة
                            </button>
                        </div>
                    </div>
                </div>
            `;
            // إضافة مستمع الحدث لزر الإضافة للسلة داخل الـ Modal
            modalContent.querySelector('.add-to-cart-btn-modal').addEventListener('click', (e) => {
                const id = e.currentTarget.dataset.productId;
                addToCart(id);
                // اختياري: إغلاق التفاصيل بعد الإضافة
                hideProductDetailModal();
            });

            showModal('product-detail-modal', 'product-detail-content');
        };

        window.hideProductDetailModal = () => hideModal('product-detail-modal', 'product-detail-content');


        // ----------------------------------
        // ✅ مستمعي الأحداث العامة
        // ----------------------------------
        
        // دالة تجميع مستمعي الأحداث للمنتجات والفلاتر
        function attachProductEventListeners() {
            // 1. مستمعي حدث إضافة للمفضلة
            document.querySelectorAll('.add-to-favorite').forEach(button => {
                button.addEventListener('click', (e) => {
                    e.stopPropagation(); // منع انتقال النقر إلى البطاقة (تفاصيل المنتج)
                    const productId = e.currentTarget.dataset.productId;
                    toggleFavorite(productId);
                });
            });

            // 2. مستمعي حدث إضافة إلى السلة
            document.querySelectorAll('.add-to-cart-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    e.stopPropagation(); // منع انتقال النقر إلى البطاقة (تفاصيل المنتج)
                    const productId = e.currentTarget.dataset.productId;
                    addToCart(productId);
                });
            });

            // 3. مستمعي أحداث الفلاتر
            document.querySelectorAll('.filter-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const filter = e.currentTarget.dataset.filter;
                    filterProducts(filter);

                    // تحديث مظهر زر الفلتر النشط
                    document.querySelectorAll('.filter-btn').forEach(btn => {
                        btn.classList.remove('bg-primary-color', 'text-white');
                        btn.classList.add('bg-gray-200', 'text-text-dark');
                    });
                    e.currentTarget.classList.add('bg-primary-color', 'text-white');
                    e.currentTarget.classList.remove('bg-gray-200', 'text-text-dark');
                });
            });
            
            // 4. مستمعي حدث النقر على بطاقة المنتج لفتح التفاصيل
            document.querySelectorAll('.product-card').forEach(card => {
                card.addEventListener('click', (e) => {
                    // نتأكد أن النقر لم يكن على زر داخل البطاقة
                    if (!e.target.closest('.add-to-cart-btn') && !e.target.closest('.add-to-favorite')) {
                        const productId = card.dataset.productId;
                        showProductDetailModal(productId);
                    }
                });
            });
        }
        
        // دالة الفلترة
        function filterProducts(filter) {
            const productCards = document.querySelectorAll('.product-card');
            productCards.forEach(card => {
                const category = card.dataset.category;
                if (!filter || filter === 'الكل' || category === filter) {
                    card.classList.remove('hidden');
                    // إعادة تشغيل الأنيمايشن للعناصر التي تظهر حديثاً
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    animateElement(card); 

                } else {
                    card.classList.add('hidden');
                }
            });
        }

        // دالة الأنيمايشن (مستقلة الآن)
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateElement(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, {
            rootMargin: '0px',
            threshold: 0.1
        });

        function animateElement(el) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }

        document.addEventListener('DOMContentLoaded', () => {
            // 1. تصيير قسم المنتجات أولاً
            renderProductsSection();
            
            // 2. مستمع حدث زر قائمة الجوال
            const menuButton = document.getElementById('menu-button');
            const mobileMenu = document.getElementById('mobile-menu');
            menuButton.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
            
            // 3. تطبيق مراقب Intersection Observer على كافة العناصر المتحركة
            document.querySelectorAll('.animated-element').forEach(el => {
                // إضافة الأنماط الأولية للإخفاء لبدء عمل الأنيمايشن
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = `opacity 0.6s ease-out, transform 0.6s ease-out ${el.dataset.delay || '0s'}`;

                observer.observe(el);
            });

            // 4. تحديث الواجهة عند التحميل الأولي
            updateUI();
        });


        // ----------------------------------
// ✅ دالة التوجيه إلى واتساب لطلب المنتجات
// ----------------------------------
function redirectToWhatsapp() {
    // يجب بناء رسالة الطلب تلقائيًا بناءً على محتوى السلة (إذا كانت السلة غير فارغة)
    const whatsappNumber = '201098575720';
    let message = 'أهلاً، أرغب في إتمام طلبي، وهذه قائمة بالمنتجات: \n\n';
    let total = 0;

    if (currentCart.length > 0) {
        currentCart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            message += `- ${item.title} (الكمية: ${item.quantity}) - الإجمالي: ${itemTotal.toFixed(2)} ج.م\n`;
            total += itemTotal;
        });
        message += `\n*الإجمالي الكلي للطلب:* ${total.toFixed(2)} ج.م`;
    } else {
        // رسالة افتراضية إذا كانت السلة فارغة
        message = 'أهلاً، أرغب في الاستفسار عن منتجاتكم أو تقديم طلب.';
    }

    // تشفير الرسالة وتكوين رابط الواتساب
    const encodedMessage = encodeURIComponent(message);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // فتح الرابط في نافذة/علامة تبويب جديدة
    window.open(whatsappLink, '_blank');
    
    // إخفاء سلة المشتريات بعد التوجيه
    hideCartModal(); 
}



