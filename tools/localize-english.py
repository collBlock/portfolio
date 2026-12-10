"""Build static English pages and add reciprocal locale links to Russian originals.

After updating Russian copy, extend DICTIONARY and run:
  python tools/localize-english.py --write
Run without --write to check translation coverage.
"""

DICTIONARY = """
Сананда Долгопятов|Sananda Dolgopyatov
Сананда|Sananda
Долгопятов|Dolgopyatov
Колорист|Colorist
колорист|colorist
К содержанию|Skip to content
Сбросить|Reset
Навигация|Main navigation
Работы|Work
Фильмография|Filmography
Подготовка проекта|Project Preparation
Подготовка|Project Prep
Обо мне|About
Сананда Долгопятов, начало|Sananda Dolgopyatov, top of page
Сананда Долгопятов, главная|Sananda Dolgopyatov, home
Обсудить проект|Get in touch
Связаться|Contact
Обсудим проект?|Have a project in mind?
Смотреть работы|View work
Смотреть работу|Watch the project
Цветокоррекция кино, сериалов,|Color grading for films, series,
рекламы и музыкальных клипов.|commercials, and music videos.
Цветокоррекция кино, сериалов, рекламы и музыкальных клипов.|Color grading for films, series, commercials, and music videos.
Колорист кино, сериалов, рекламы и клипов|Colorist for Films, Series, Commercials & Music Videos
Избранные работы|Selected Work
Все работы|All Work
Фильтры работ|Work filters
Яркость|Brightness
Температура|Color temperature
Светлое|Light
Тёмное|Dark
Тёплое|Warm
Холодное|Cool
Работ с таким сочетанием нет. Попробуйте поменять или сбросить фильтры.|No projects match. Try changing or resetting the filters.
Управление избранными кадрами|Featured stills controls
Предыдущий кадр|Previous still
Следующий кадр|Next still
Пауза|Pause
На главную|Back to home
Наверх|Back to top
Сериалы и полный метр|Series & Feature Films
Документальное кино|Documentaries
Короткие метры|Short Films
Музыкальные клипы|Music Videos
Веб-видео|Web Video
Скоро релиз|Coming Soon
Цветокоррекция всего выпуска|Color grading for the full episode
Кадры из проекта|Project Stills
Закрыть|Close
Масштаб|Zoom
Масштаб кадра|Image zoom
Увеличить кадр|Zoom in
Уменьшить кадр|Zoom out
СЛЕДУЮЩАЯ РАБОТА|NEXT PROJECT
Короткий метр|Short film
Музыкальный клип|Music video
Подборка кадров|Selected stills
Киноэтюды|Film Studies
Пьета|Pietà
Питч|Pitch
Хамелеон|Chameleon
Зайку бросила хозяйка|Zayku brosila khozyayka
НГУЕН|NGUYEN
В сердце|V serdtse
Давай мириться|Davay miritsya
Стая|Staya
Миша Выше|Misha Vyshe
По полям|Po polyam
Неудобная встреча|Neudobnaya vstrecha
Цветовая проба|Color Study
Цветовые пробы|Color Studies
Репортажная съёмка для СберБанка|Event Coverage for SberBank
Зависимые|Zavisimye
Истории у костра|Istorii u kostra
Три пятёрки|Tri pyatyorki
Микродрама|Microdrama
Кепка|Kepka
Бл***|Bl***
Зарница|Zarnitsa
Феодор|Feodor
Вечная осень|Vechnaya osen
Биохакинг|Biohacking
Режиссёр:|Director:
Оператор-постановщик:|Director of Photography:
Алексей Горский|Alexey Gorsky
Оскар Толкачев|Oskar Tolkachev
Оскар Толкачёв|Oskar Tolkachev
Наталия Невская|Natalia Nevskaya
Анастасия Федина|Anastasia Fedina
Мария Щанкина|Maria Shchankina
Нео|Neo
Я колорист. Подбираю палитру и контраст под историю и свет в кадре. Люблю и плёночную фактуру, и чистое цифровое изображение.|I’m a colorist. I shape the palette and contrast around the story and the light in each shot. I love both the texture of film and a clean digital image.
Работаю удалённо в DaVinci Resolve.|I work remotely in DaVinci Resolve.
Пришлите монтаж или несколько кадров и напишите, к какой дате нужен цвет.|Send me your edit or a few stills, and let me know when you need the grade.
Написать в Telegram|Message me on Telegram
Написать в Instagram|Message me on Instagram
Связаться с Санандой|Contact Sananda
Обсудить цветокоррекцию проекта|Discuss your color grade
Как передать проект на цветокоррекцию|How to hand off a project for color grading
Как подготовить проект к цветокоррекции: авторский гайд Сананды Долгопятова по тримам и референсному видео в DaVinci Resolve.|Sananda Dolgopyatov’s guide to preparing trimmed media and a reference video in DaVinci Resolve.
Подготовка проекта к цветокоррекции|Preparing a project for color grading
Копия проекта|Project copy
Скопируйте проект и соберите исходники в одну папку. На цветокоррекцию уходит копия — оригинал остаётся у вас.|Duplicate your project and gather the original media in one folder. Send the copy for grading and keep the original.
Материал|Media
Выберите, как удобнее передать материал:|Choose how you’d like to send the media:
Как передать материал|Media delivery options
Тримы|Trimmed media
фрагменты с запасом|used clips with handles
Все исходники|All source media
папка + проект|media folder + project
Монтаж в прорезе|Flattened edit
одним файлом|one file
Проверьте, что все файлы на месте.|Check that all the files are included.
Гайд|Guide
Как сделать тримы в DaVinci Resolve|How to trim media in DaVinci Resolve
Пошаговая инструкция: подготовка копии проекта, сборка тримов через Media Management и вывод референсного видео с таймкодами.|Step by step: duplicate the project, trim the media with Media Management, and export a reference video with burned-in timecode.
Открыть гайд|Read the guide (in Russian)
Референсное видео|Reference video
Выведите референс с таймкодами: по нему видно, какой монтаж и какая версия кадра идут в работу.|Export a reference with burned-in timecode so we can verify the cut and shot versions.
Есть вопросы по подготовке?|Questions about the handoff?
Напишите в Telegram — подскажу, что нужно именно вашему проекту.|Message me on Telegram and I’ll help you figure out what to send for your project.
Вариант|Option
Вся папка с исходниками и файл проекта. Можно передать на диске при личной встрече или курьером, либо загрузить на облачный диск — как удобнее.|Send the full source media folder and the project file. You can hand over a drive, send it by courier, or upload everything to cloud storage.
Одна секвенция одним файлом: монтаж в прорезе без нахлёстов и запаса. Подойдёт, если не нужно отдавать отдельные исходники.|Export the locked sequence as one flattened file, without overlapping clips or handles. This works if you don’t need to send the individual source clips.
Статья готовится|Guide coming soon
Не удалось загрузить кадр|Could not load the still
Включить автопоказ|Play slideshow
Приостановить автопоказ|Pause slideshow
Кадр |Still\u0020
 из | of\u0020
Работ в подборке: |Projects shown:\u0020
Открыть проект «В сердце»|Open project: V serdtse
КОРОТКИЙ МЕТР · неофициальный грейд|SHORT FILM · unofficial grade
ПОДБОРКА КАДРОВ · цветокоррекция|SELECTED STILLS · color grading
РЕПОРТАЖ · цветокоррекция|EVENT COVERAGE · color grading
· короткий метр · цветокоррекция|· short film · color grading
· музыкальный клип · цветокоррекция|· music video · color grading
цветокоррекция|color grading
Цветокоррекция|Color Grading
Сананда Долгопятов (Sananda Dolgopyatov), колорист. Цветокоррекция кино, сериалов, рекламы и музыкальных клипов. Избранные работы и фильмография.|Sananda Dolgopyatov, colorist for films, series, commercials, and music videos. Selected work and filmography.
Две подборки кадров. На обложке мягкий контровой свет и тёплые оттенки кожи.|Two sets of stills. The cover features soft backlight and warm skin tones.
Две подборки кадров. Цветокоррекция Сананды Долгопятова: от мягкого контрового света до плотных теней.|Two collections of stills graded by Sananda Dolgopyatov, from soft backlight to deep shadows.
Кадры из коротких форм. Свет из окна, зелень и тёплые детали в полутёмной комнате.|Stills from short-form projects. Window light, greenery, and warm details in a dim room.
Дневной свет в салоне, тёплые поручни и естественные оттенки кожи.|Daylight in the tram, warm handrails, and natural skin tones.
В тёмном интерьере красный неон и куртка выделяются на фоне холодного света.|Red neon and a red jacket stand out against cool light in a dark interior.
От золотого заката к холодным сумеркам и огням ночного города.|From golden sunset to cool dusk and the lights of the city at night.
Открытое небо и тёплая земля задают палитру дневных сцен.|Open skies and warm earth set the palette for the daytime scenes.
Неофициальная версия цветокоррекции короткометражного фильма. Кадры с янтарным светом, мягкими полутонами и глубокими тенями.|An unofficial grade for a short film, with amber light, soft midtones, and deep shadows.
Неофициальная версия цветокоррекции. Тёплый свет выделяет лицо на тёмном фоне.|An unofficial grade. Warm light picks out a face against a dark background.
Приглушённая палитра сохраняет полумрак, локальный свет выделяет лицо.|A muted palette holds the room in near-darkness, with a pool of light picking out the face.
Прохладная офисная палитра, сдержанный контраст и фиолетовый шарф как акцент.|A cool office palette, restrained contrast, and a purple scarf as the color accent.
Тёплый дневной свет на лицах, плотная зелень на заднем плане.|Warm daylight on faces against deep greens in the background.
Фирменный зелёный задаёт палитру, естественные оттенки кожи удерживают внимание на людях.|The brand’s green sets the palette while natural skin tones keep the focus on the people.
Холодные полутона и приглушённый цвет. Лицо читается даже в тени.|Cool midtones and muted color keep the face readable even in shadow.
Холодный свет подчёркивает масштаб зала. Красный постамент выделяется на почти монохромном фоне.|Cool light brings out the scale of the hall. A red pedestal stands out in the near-monochrome frame.
Киноэтюды — подборка кадров короткой формы с цветокоррекцией Сананды Долгопятова. Дневной свет в глубоком интерьере, зелень и тёплые детали.|Film Studies is a collection of short-form stills graded by Sananda Dolgopyatov: daylight in a deep interior, greenery, and warm details.
Короткометражный фильм «Зайку бросила хозяйка». Кадры из цветокоррекции Сананды Долгопятова: приглушённая палитра и глубокий полумрак.|Stills from Sananda Dolgopyatov’s grade for Zayku brosila khozyayka, a short film with a muted palette and deep shadows.
Сананда Долгопятов, цветокоррекция короткого метра «Пьета». Холодный свет, глубокие тени и один красный акцент в кадре с каменными колоннами.|Sananda Dolgopyatov’s grade for the short film Pietà: cool light, deep shadows, and a single red accent among stone columns.
Цветокоррекция клипа Миша Выше «По полям». В подборке Сананды Долгопятова — кадры с открытым небом, мягким дневным светом и всадниками.|Color grading for Misha Vyshe’s Po polyam. Stills by Sananda Dolgopyatov feature open skies, soft daylight, and riders on horseback.
Цветокоррекция клипа Саши Нгуена «Стая». Тёплый свет заката, холодные сумерки и ночной город в кадрах Сананды Долгопятова.|Sananda Dolgopyatov’s color grade for Sasha Nguyen’s Staya moves from warm sunset to cool dusk and a city at night.
Цветокоррекция короткого метра «Хамелеон». В подборке Сананды Долгопятова — плотные тени, холодный неон и красные акценты в интерьере.|Sananda Dolgopyatov’s grade for the short film Chameleon: deep shadows, cool neon, and red accents.
Цветокоррекция короткометражного фильма No Sides. В галерее Сананды Долгопятова — кадры с холодными полутонами, приглушённым цветом и плотными тенями.|Sananda Dolgopyatov’s grade for the short film No Sides: cool midtones, muted color, and deep shadows.
Цветокоррекция короткометражного фильма «Питч» в портфолио Сананды Долгопятова. Прохладная офисная палитра и фиолетовый акцент.|Sananda Dolgopyatov’s grade for Pitch, a short film with a cool office palette and a purple accent.
Цветокоррекция музыкального клипа НГУЕН «В сердце». Кадры с тёплым дневным светом и плотной зеленью в портфолио колориста Сананды Долгопятова.|Color grading for NGUYEN’s V serdtse. Warm daylight and deep greens in stills by Sananda Dolgopyatov.
Цветокоррекция музыкального клипа НГУЕН «Давай мириться». Кадры из работы Сананды Долгопятова и ссылка на клип.|Stills from Sananda Dolgopyatov’s grade for NGUYEN’s Davay miritsya, with a link to the music video.
Цветокоррекция репортажной съёмки для СберБанка. Кадры с мероприятия в портфолио Сананды Долгопятова: лица, интерьер и фирменные зелёные акценты.|Color grading for a SberBank event video. Stills by Sananda Dolgopyatov feature people, interiors, and the brand’s green accents.
Цветокоррекция короткометражного фильма|Short Film Color Grading
Цветокоррекция короткого метра|Short Film Color Grading
Цветокоррекция клипа|Music Video Color Grading
Подборка цветокоррекции|Color Grading Portfolio
Репортаж для СберБанка|SberBank Event Coverage
Девушка и мужчина разговаривают у воды, кадр из клипа НГУЕН «В сердце»|A woman and a man talk by the water in NGUYEN’s V serdtse
Девушка смотрит на мужчину на берегу, на фоне воды и зелени|A woman looks at a man by the water, with greenery in the background
Бегун в синей футболке раскидывает руки|A runner in a blue shirt spreads his arms
Бегуны на трассе, зрители держат зелёные таблички|Runners on the course as spectators hold up green signs
Бегунья на финишной прямой среди зелёных стоек|A runner approaches the finish between green posts
Белая кепка с логотипом Сбера|A white cap with the Sber logo
Бордовая машина под ночными городскими огнями|A burgundy car under city lights at night
Бордовая машина у деревянного ограждения в лучах заката|A burgundy car next to a wooden fence in sunset light
Ведущая в красной куртке с микрофоном|A presenter in a red jacket holds a microphone
Водитель в тёмном салоне в сумерках|A driver inside a dark car at dusk
Водитель за лобовым стеклом на лесной дороге|A driver seen through a windshield on a forest road
Водитель за лобовым стеклом с голубыми отражениями|A driver behind a windshield with blue reflections
Водитель и дорога, видимые сквозь лобовое стекло|A driver and the road seen through the windshield
Всадник на вороной лошади в поле под голубым небом|A rider on a black horse in a field beneath blue sky
Глаз в полосе света, чёрно-белый кадр|An eye in a strip of light, in black and white
Глаз вороной лошади крупным планом|Close-up of a black horse’s eye
Две женщины разговаривают в холодном свете|Two women talking in cool light
Две ярко освещённые фигуры на чёрном фоне|Two brightly lit figures against black
Двое за столом между синим окном и красной подсветкой|Two people at a table between a blue window and red accent light
Двое мужчин разговаривают в офисном коридоре, один в фиолетовом шарфе|Two men talk in an office corridor; one wears a purple scarf
Двое на тёмной лестнице у металлических перил|Two people beside a metal railing on a dark stairway
Двое сидят за столиком на фоне синих окон|Two people sit at a table against blue windows
Девушка в очках смотрит на мужчину в жилете|A woman in glasses looks at a man in a vest
Девушка рядом с вентиляцией, лицо освещено в тёмном кадре|A woman by a vent, her face lit in a dark frame
Женщина в голубой кепке у информационного стенда|A woman in a blue cap by an information stand
Женщина в тёплом свете на тёмном фоне|A woman in warm light against a dark background
Женщина в тёплом свете смотрит на собеседника|A woman in warm light looks at the person she’s talking to
Женщина говорит по телефону в тёплом интерьере|A woman on the phone in a warm-toned room
Женщина держит чашку в тёплом свете|A woman holds a cup in warm light
Женщина за столом на мероприятии СберБанка на зелёном фоне|A woman at a SberBank event against a green backdrop
Женщина за столом у большого окна с растениями|A woman at a table beside a large window and plants
Женщина играет на гитаре в комнате с настольной лампой|A woman plays guitar in a room lit by a table lamp
Женщина лежит в темноте, лицо освещено|A woman lies in darkness with light on her face
Женщина лежит на диване за столиком с цветами|A woman lies on a couch behind a table with flowers
Женщина лежит на подушке под покрывалом|A woman lies on a pillow underneath a blanket
Женщина лежит рядом с источником жёлтого света|A woman lies next to a yellow light source
Женщина подпирает подбородок рукой у окна|A woman rests her chin on her hand by a window
Женщина с чашкой, чёрно-белый кадр|A woman with a cup, in black and white
Женщина сидит в полумраке помещения|A woman sits in a dim room
Женщина смотрит в камеру, оранжевый фон|A woman looks at the camera against an orange backdrop
Женщина смотрит в телефон на заснеженной улице|A woman looks at her phone on a snowy street
Женщина смотрит на собеседницу в полутёмном зале|A woman looks at another woman in a dim hall
Женщина у синей двери в общественном транспорте|A woman beside a blue door on public transport
Женщина у столика держится рукой за голову|A woman at a table holds her head in one hand
Записка среди цветов|A note among flowers
Кабриолет с двумя пассажирами на затенённой дороге|Two people in a convertible on a shaded road
Косые лучи света в тёмной конюшне|Slanting beams of light in a dark stable
Красный титр «Зайку бросила хозяйка» на тёмном фоне|The film title in red against a dark background
Красный трамвай рядом с белым фасадом|A red tram beside a white facade
Кричащая женщина среди людей в тёмной одежде|A woman screams amid people dressed in dark clothes
Крупный план в тёплом контровом свете|A close-up in warm backlight
Крупный план глаза в узкой полосе света|Close-up of an eye in a narrow strip of light
Крупный план мужчины на фоне серого неба и металлических перил|Close-up of a man against gray sky and a metal railing
Лицо гитаристки в тёплом свете|A guitarist’s face in warm light
Лицо женщины крупным планом в тёплом свете|Close-up of a woman’s face in warm light
Машина на ночной парковке, вид через лобовое стекло|A car in a parking lot at night, seen through the windshield
Металлическая решётка в тёмном интерьере|A metal grille in a dark room
Мужчина в белой футболке говорит по телефону|A man in a white T-shirt talks on the phone
Мужчина в белой футболке стоит в дверном проёме|A man in a white T-shirt stands in a doorway
Мужчина в костюме сидит перед открытым ноутбуком|A man in a suit sits in front of an open laptop
Мужчина в красной куртке в тёмном баре|A man in a red jacket in a dark bar
Мужчина в красной куртке в тёмном интерьере с сине-розовым неоном|A man in a red jacket in a dark room with blue and pink neon
Мужчина в красной куртке смотрит на собеседницу|A man in a red jacket looks at the woman he’s talking to
Мужчина в красном свете откинулся назад, за ним зелёная штора|A man leans back in red light with a green curtain behind him
Мужчина в очках и фиолетовом шарфе крупным планом|Close-up of a man in glasses and a purple scarf
Мужчина в тёмной куртке стоит в дверях|A man in a dark jacket stands in a doorway
Мужчина в фиолетовом шарфе за столом в переговорной|A man in a purple scarf at a meeting table
Мужчина в чёрном на фоне синей и оранжевой подсветки|A man dressed in black against blue and orange light
Мужчина держит птицу на вытянутой руке|A man holds a bird on his outstretched arm
Мужчина и женщина в кабриолете на тенистой дороге|A man and a woman in a convertible on a shaded road
Мужчина и женщина лежат рядом на траве|A man and a woman lie side by side in the grass
Мужчина и женщина соединяют руки над сиденьями кабриолета|A man and a woman join hands above the seats of a convertible
Мужчина играет на гитаре на диване|A man plays guitar on a couch
Мужчина оглядывается в офисном коридоре|A man looks back in an office corridor
Мужчина перед стеной с граффити|A man in front of a graffiti-covered wall
Мужчина поднимает руки у стены сарая|A man raises his hands beside a barn wall
Мужчина прижимает салфетку к лицу|A man presses a napkin to his face
Мужчина рядом с лошадью в деревянной конюшне|A man beside a horse in a wooden stable
Мужчина сидит в салоне городского транспорта у жёлтых поручней|A man sits next to yellow handrails on public transport
Мужчина стоит у красного дивана в полутёмной комнате|A man stands by a red couch in a dim room
Мужчина у жёлтых поручней в салоне городского транспорта|A man by yellow handrails on public transport
Музыканты играют в салоне трамвая|Musicians playing inside a tram
Обломки в резком боковом свете|Debris in harsh side light
Пара поднимает руки в кабриолете на фоне яркой зелени|A couple raise their hands in a convertible against bright greenery
Пара сидит на деревянном настиле у воды|A couple sit on a wooden platform by the water
Пара сидит у воды на фоне леса|A couple sit by the water with forest behind them
Пассажир в наушниках наклоняет голову|A passenger wearing headphones tilts his head
Плечо в ярком контровом свете, чёрно-белый кадр|A shoulder in strong backlight, in black and white
Плечо и профиль в тёплом контровом свете|A shoulder and profile in warm backlight
Плотный букет персиковых роз|A full bouquet of peach roses
Профиль женщины на фоне ряда фигур в чёрном|A woman in profile against a row of figures dressed in black
Пустое кресло и карандаши у белого стола|An empty chair and pencils beside a white desk
Расстроенная женщина крупным планом|Close-up of an upset woman
Рука на грифе акустической гитары|A hand on the neck of an acoustic guitar
Рука над чашкой, чёрно-белый кадр|A hand over a cup, in black and white
Рука рядом с фигурой на тёмной земле|A hand beside a figure on dark ground
Рука с блестящим металлическим предметом в темноте|A hand holding a shiny metal object in darkness
Рука с пакетиком чая над чашкой|A hand holds a tea bag over a cup
Руки пассажира с телефоном у борта салона|A passenger holds a phone next to the window
Руки раскладывают голубые листы на столе|Hands arrange blue sheets of paper on a table
Руки с ручкой у раскрытой записной книжки|Hands holding a pen over an open notebook
Саша Нгуен в наушниках у микрофона на фоне леса|Sasha Nguyen wearing headphones at a microphone against a forest backdrop
Саша Нгуен в поле за окном припаркованной машины|Sasha Nguyen in a field, seen through a parked car’s window
Саша Нгуен жестикулирует в окне машины на закате|Sasha Nguyen gestures through a car window at sunset
Саша Нгуен за рулём в профиль на фоне светлого неба|Sasha Nguyen in profile at the wheel against a bright sky
Саша Нгуен поёт за рулём, за окном зелень|Sasha Nguyen sings at the wheel with greenery outside
Саша Нгуен у окна машины на фоне золотого заката|Sasha Nguyen at a car window against a golden sunset
Тень и лошадиная грива на освещённой дорожке|A horse’s mane and a shadow on a sunlit path
Титр No Sides на чёрном фоне|The No Sides title against black
Толпа бегунов на городской трассе, верхний ракурс|Overhead view of a crowd of runners on a city course
Три девушки с инструментами возле окна|Three women with instruments by a window
Трое мужчин разговаривают у окон в коридоре|Three men talk by corridor windows
Трое сидят на траве под вечерним солнцем|Three people sit on the grass in the evening sun
Трое сидят у ночного костра|Three people sit around a campfire at night
Тёмная фигура на полу перед рядом людей в контровом свете|A dark figure on the floor in front of a backlit row of people
Тёмный интерьер с холодным светом в глубине|A dark interior with cool light in the background
Улыбающаяся женщина в полутёмном баре|A woman smiles in a dim bar
Участник забега в тёмных очках поднимает руку|A runner wearing dark glasses raises a hand
Участник забега с номером на фоне зелёного склона|A runner wearing a race bib against a green hillside
Фигура в маске зайца в тёмном помещении|A figure in a hare mask in a dark room
Фигура в почти чёрном кадре со слабым синим светом|A figure in near-darkness with faint blue light
Фигура в тени на фоне слабых огней|A figure in shadow against faint lights
Фигура в холодном свете между каменными колоннами, перед ней красный постамент|A figure in cool light between stone columns, with a red pedestal in front
Фигура у стены с узором в полумраке|A figure beside a patterned wall in dim light
Фигуры у каменных колонн, наклонный ракурс|Figures by stone columns in a tilted shot
Человек пишет за столом в полутёмной комнате, освещённой большим окном|A person writes at a desk in a dim room lit by a large window
Юноша с цветами у окна|A young man with flowers beside a window
Все исходники + проект|All source media + project
Портфолио|Portfolio
"""
import argparse, html, json, os, posixpath as pos, re
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

ROOT = Path(__file__).resolve().parents[1] if '__file__' in globals() and __file__ != '<stdin>' else Path(os.environ['LOCALAPPDATA'])/'Temp'/'sananda-glass-deploy-20261210'
BASE = 'https://sananda.ru/'
CYR = re.compile(r'[\u0400-\u04ff]')
TOKEN = re.compile(r'<!--[\s\S]*?-->|<[^>]+>|[^<]+')
URL_ATTRS = {'src', 'href', 'srcset', 'data-src', 'poster'}
SEO = {'content', 'aria-label', 'alt', 'title'}
pairs = dict(line.split('|', 1) for line in DICTIONARY.splitlines() if line)
lookup = re.compile('|'.join(re.escape(key) for key in sorted(pairs, key=len, reverse=True)))
missing = set()
def en(value):
    value = value.replace('\u00a0',' ')
    value = re.sub(r'^Открыть кадр (\d+) крупно: ', r'Open still \1: ', value)
    value = lookup.sub(lambda m: pairs[m[0]], value)
    if CYR.search(value):
        missing.add(value.strip())
    return value.replace(chr(171), chr(8220)).replace(chr(187), chr(8221))

def clean_url(path):
    return path.removesuffix('index.html') if path.endswith('index.html') else path
def target(path, lang):
    return BASE + ('en/' if lang == 'en' else '') + clean_url(path)
def switch(s, path, lang):
    other = 'en' if lang == 'ru' else 'ru'
    variants = {'ru': target(path,'ru'), 'en': target(path,'en')}
    alt = '\n'.join(f'<link rel="alternate" hreflang="{code}" href="{url}">' for code,url in [*variants.items(),('x-default',variants['ru'])])
    s = re.sub(r'(<link rel="canonical"[^>]+>)',lambda m:m[0]+'\n'+alt,s, count=1)
    pair = pos.relpath(('en/' if other == 'en' else '')+path, pos.dirname(('en/' if lang == 'en' else '')+path) or '.')
    if pair.endswith('index.html'):
        pair = pair[:-len('index.html')] or './'
    link = f'<a class="lang-switch" href="{pair}" hreflang="{other}" lang="{other}" aria-label="{("English version" if other=="en" else "Русская версия")}">{other.upper()}</a>'
    s,n = re.subn(r'(<a class="toplink" [\s\S]*?</a>)',lambda m:'<div class="top-actions">'+link+m[0]+'</div>',s,count=1)
    assert n == 1, path
    prefix = '../' * (path.count('/') + (lang == 'en'))
    return s.replace('</head>', f'\n<link rel="stylesheet" href="{prefix}language.css?v=swipe-header-20261210">\n<script defer src="{prefix}scroll-header.js?v=2"></script>\n</head>',1)

def translate(s, path, pages):
    folder = pos.dirname(path)
    en_folder = 'en/' + folder if folder else 'en'
    this = target(path, 'ru')
    that = target(path, 'en')
    def rewrite_url(v):
        if not v or v.startswith(('#','//')): return v
        u = urlsplit(v)
        if u.scheme or u.netloc: return v
        norm = pos.normpath(pos.join(folder, u.path)) if not u.path.startswith('/') else pos.normpath(u.path.lstrip('/'))
        if norm in pages or norm in ('showcase.js','prep.js'): norm = 'en/' + norm
        rel = pos.relpath(norm, en_folder)
        return urlunsplit(('', '', rel, u.query, u.fragment))
    def datum(v):
        if isinstance(v, list): return [datum(i) for i in v]
        if isinstance(v, dict):
            return {k: ('en' if k=='inLanguage' else datum(x)) for k,x in v.items()}
        if not isinstance(v,str): return v
        if v.startswith(BASE):
            if v == BASE+'#colorist': return v
            if this != BASE and (v == this or v.startswith(this+'#')): return that+v[len(this):]
            if v in (BASE,BASE+'#website',BASE+'#page'): return BASE+'en/'+v[len(BASE):]
            return v
        return en(v) if CYR.search(v) else v
    def ld(m):
        return m[1]+json.dumps(datum(json.loads(m[2])),ensure_ascii=False,separators=(',',':'))+m[3]
    schema = []
    def hold(m):
        schema.append(ld(m))
        return f'<!--schema-slot-{len(schema)-1}-->'
    s = re.sub(r'(<script type="application/ld\+json">)([\s\S]*?)(</script>)',hold,s)
    def token(m):
        v=m[0]
        if v.startswith('<!--'): return v
        if not v.startswith('<'):
            if not CYR.search(v): return v
            return re.sub(r'(\S(?:[\s\S]*?\S)?)(?=\s*$)',lambda a:html.escape(en(html.unescape(a[0])),quote=False),v,count=1)
        if v.startswith('<html '): v=v.replace('lang="ru"','lang="en"',1)
        def attr(a):
            k,x=a.groups()
            if k in SEO:
                if x == this and ('rel="canonical"' in v or 'property="og:url"' in v): x=that
                elif k=='content' and x=='ru_RU': x='en_US'
                elif k=='content' and x=='ru' and 'name="language"' in v: x='en'
                elif CYR.search(x): x=html.escape(en(html.unescape(x)),quote=True)
            elif k in URL_ATTRS:
                if 'rel="canonical"' in v: x=that
                elif k=='srcset': x=', '.join(' '.join([rewrite_url(p[0]),*p[1:]]) for p in (chunk.strip().split() for chunk in x.split(',')) if p)
                else: x=rewrite_url(x)
            return f'{k}="{x}"'
        return re.sub(r'(?<![\w-])([\w-]+)="([^"]*)"',attr,v)
    s=TOKEN.sub(token,s)
    for i,block in enumerate(schema): s=s.replace(f'<!--schema-slot-{i}-->',block)
    return s

CSS = '''/* Language switch shares the existing contact column. */
.top-actions {
  display: flex;
  align-items: center;
  justify-self: end;
  gap: clamp(6px, 1vw, 14px);
}
.top-actions > * { white-space: nowrap; }
.lang-switch {
  display: inline-grid;
  place-items: center;
  min-inline-size: 44px;
  min-block-size: 44px;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-2);
  color: var(--muted);
  font-size: var(--text-small);
  font-weight: 700;
}
.lang-switch:hover, .lang-switch:focus-visible {
  border-color: var(--color-accent-text);
  color: var(--ink);
}
@media (max-width: 650px) {
  html { scroll-padding-top: var(--mobile-header-height, 0px); }
  header.top[data-scroll-header] {
    position: sticky;
    top: 0;
    z-index: 5;
    transition: transform 120ms ease-out;
  }
  header.top[data-scrolled] { background: #090b0e; }
  header.top[data-header-hidden]:not(:has(:focus-visible)) {
    transform: translateY(calc(-100% - 1px));
    transition-duration: 180ms;
    pointer-events: none;
  }
  .lang-switch {
    position: relative;
    border-color: transparent;
    font-size: .6875rem;
  }
  .lang-switch::before {
    content: "";
    position: absolute;
    inset: 8px 7px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-1);
    pointer-events: none;
  }
  .lang-switch:hover, .lang-switch:focus-visible { border-color: transparent; }
  .lang-switch:hover::before, .lang-switch:focus-visible::before {
    border-color: var(--color-accent-text);
  }
}
@media (min-width: 741px) and (max-width: 900px) {
  .top {
    grid-template-columns: minmax(0, 1fr) auto;
    padding-block: var(--space-2);
  }
  .site-nav {
    grid-area: 2 / 1 / 3 / -1;
    justify-content: center;
  }
}
@media (min-width: 901px) {
  .top {
    grid-template-columns: minmax(max-content, 1fr) auto minmax(max-content, 1fr);
  }
}
'''

def generate():
    paths=['index.html',*sorted(p.relative_to(ROOT).as_posix() for p in (ROOT/'projects').glob('*.html')),'preparation/index.html']
    files={}
    for path in paths:
        ru=(ROOT/path).read_text(encoding='utf-8')
        # Strip only our own enhancements so the command can be rerun on updated Russian copy.
        ru=re.sub(r'\n<link rel="alternate" hreflang="(?:ru|en|x-default)" href="[^"]+">','',ru)
        ru=re.sub(r'\n<link rel="stylesheet" href="(?:\.\./)*language\.css(?:\?[^"]*)?">\n(?:<script defer src="(?:\.\./)*scroll-header\.js(?:\?[^"]*)?"></script>\n)?','',ru)
        ru=re.sub(r'<div class="top-actions"><a class="lang-switch" [^>]+>EN</a>(<a class="toplink" [\s\S]*?</a>)</div>',r'\1',ru,count=1)
        files[path]=switch(ru,path,'ru')
        files['en/'+path]=switch(translate(ru,path,set(paths)),path,'en')
    for js in ['showcase.js','prep.js']:
        s=(ROOT/js).read_text(encoding='utf-8')
        def quoted(m):
            q,val=m.groups()
            if CYR.search(val):
                if val=='Открыть проект «': val='Open project: '
                else: val=en(val)
            elif val=='»': val=''
            if js=='showcase.js' and val.startswith('assets/'): val='../'+val
            return q+val+q
        s=re.sub(r"""(['"])([^'"\n]*)\1""",quoted,s)
        files['en/'+js]=s
    files['language.css']=CSS
    xml=(ROOT/'sitemap.xml').read_text(encoding='utf-8')
    xml=re.sub(r'\n  <url><loc>https://sananda\.ru/en/[^<]*</loc></url>','',xml)
    new_urls='\n'.join('  <url><loc>'+target(p,'en')+'</loc></url>' for p in paths)
    files['sitemap.xml']=xml.replace('</urlset>',new_urls+'\n</urlset>')
    return files

if __name__ == '__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--write',action='store_true')
    args=parser.parse_args()
    files=generate()
    if missing:
        print('\n'.join(sorted(missing)))
        raise SystemExit(1)
    if args.write:
        for path,data in files.items():
            dest=ROOT/path
            dest.parent.mkdir(parents=True,exist_ok=True)
            dest.write_text(data,encoding='utf-8',newline='\n')
    print(f'{len(files)} outputs; {sum(p.endswith(".html") and p.startswith("en/") for p in files)} English pages')
