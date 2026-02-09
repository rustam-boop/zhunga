const categories = [
  {
    color: '#ff6f91',
    name: 'Розовый — 粉色 (fěnsè)',
    category: 'Творчество — 创造力 (chuàngzào lì)',
    questions: [
      'Если бы у тебя была суперсила, что бы ты создал(а)? — 如果你有超能力，你会创造什么？(rúguǒ nǐ yǒu chāonénglì, nǐ huì chuàngzào shénme?)',
      'Какая музыка вдохновляет тебя на что-то новое? — 什么音乐会激发你做新东西？(shénme yīnyuè huì jīfā nǐ zuò xīn dōngxi?)',
      'Придумай название для новой страны. — 给一个新国家起个名字。(gěi yí gè xīn guójiā qǐ gè míngzì.)',
      'Что бы ты добавил(а) в идеальный город? — 你会在理想的城市里加上什么？(nǐ huì zài lǐxiǎng de chéngshì lǐ jiā shàng shénme?)',
      'Какой фильм ты бы переснял(а) по-своему? — 哪部电影你会用自己的方式重拍？(nǎ bù diànyǐng nǐ huì yòng zìjǐ de fāngshì chóngpāi?)',
      'Опиши идеальную обложку для книги. — 描述一下理想的书封面。(miáoshù yíxià lǐxiǎng de shū fēngmiàn.)',
      'Если бы у тебя был свой музей, что бы в нём было? — 如果你有自己的博物馆，里面会有什么？(rúguǒ nǐ yǒu zìjǐ de bówùguǎn, lǐmiàn huì yǒu shénme?)',
      'Придумай новый праздник и его традиции. — 创造一个新节日和它的传统。(chuàngzào yí gè xīn jiérì hé tā de chuántǒng.)',
      'Какой необычный цвет ты бы изобрёл(а)? — 你会发明一种什么特别的颜色？(nǐ huì fāmíng yì zhǒng shénme tèbié de yánsè?)',
      'Как бы выглядел твой личный герб? — 你的个人徽章会是什么样？(nǐ de gèrén huīzhāng huì shì shénme yàng?)',
      'Сочини короткий слоган для нашей игры. — 为我们的游戏创作一句短口号。(wèi wǒmen de yóuxì chuàngzuò yí jù duǎn de kǒuhào.)',
      'Какая вещь должна быть в наборе любого творца? — 每个创造者的工具包里一定要有什么？(měi gè chuàngzuò zhě de gōngjùbāo lǐ yídìng yào yǒu shénme?)',
      'Придумай новое правило для школы мечты. — 为梦想中的学校创作一个新规则。(wèi mèngxiǎng zhōng de xuéxiào chuàngzuò yí gè xīn guīzé.)',
      'Какая песня могла бы стать гимном твоего дня? — 哪首歌可以成为你一天的主题曲？(nǎ shǒu gē kěyǐ chéngwéi nǐ yì tiān de zhǔtíqǔ?)',
      'Нарисуй в воображении город будущего. — 在想象中画出未来城市。(zài xiǎngxiàng zhōng huà chū wèilái chéngshì.)',
      'Какая профессия будущего могла бы тебе подойти? — 哪种未来职业可能适合你？(nǎ zhǒng wèilái zhíyè kěnéng shìhé nǐ?)',
      'Какой предмет ты бы добавил(а) в инвентарь героя игры? — 你会在游戏英雄的背包里加上哪件物品？(nǐ huì zài yóuxì yīngxióng de bèibāo lǐ jiā shàng nǎ jiàn wùpǐn?)',
      'Если бы ты сделал(а) настольную игру, о чём она была бы? — 如果你做一款桌游，它会关于什么？(rúguǒ nǐ zuò yí kuǎn zhuōyóu, tā huì guānyú shénme?)',
      'Придумай название для волшебного животного. — 给一种魔法动物起个名字。(gěi yì zhǒng mófǎ dòngwù qǐ gè míngzì.)',
      'Какой подарок ты бы сделал(а) своими руками? — 你会亲手做什么礼物？(nǐ huì qīnshǒu zuò shénme lǐwù?)',
      'Опиши сцену из фильма, которого ещё не существует. — 描述一段还不存在的电影场景。(miáoshù yí duàn hái bù cúnzài de diànyǐng chǎngjǐng.)',
      'Какую мелочь можно превратить в произведение искусства? — 什么小物件可以变成艺术品？(shénme xiǎo wùjiàn kěyǐ biàn chéng yìshùpǐn?)',
      'Придумай логотип для команды строителей башни. — 为建塔团队设计一个标志。(wèi jiàn tǎ tuánduì shèjì yí gè biāozhì.)',
      'Какая архитектура тебе кажется самой красивой? — 哪种建筑风格在你看来最美？(nǎ zhǒng jiànzhù fēnggé zài nǐ kànlái zuì měi?)',
      'Если бы ты был(а) дизайнером одежды, что бы создал(а)? — 如果你是服装设计师，你会设计什么？(rúguǒ nǐ shì fúzhuāng shèjìshī, nǐ huì shèjì shénme?)',
      'Какой новый вкус мороженого ты бы придумал(а)? — 你会创作哪种新的冰淇淋口味？(nǐ huì chuàngzuò nǎ zhǒng xīn de bīngqílín kǒuwèi?)',
      'Придумай название для крутого стартапа. — 给一个酷的创业公司起名字。(gěi yí gè kù de chuàngyè gōngsī qǐ míngzì.)',
      'Какой предмет интерьера ты бы придумал(а) для уютного дома? — 你会为温馨的家创作哪件家居用品？(nǐ huì wèi wēnxīn de jiā chuàngzuò nǎ jiàn jiājū yòngpǐn?)',
      'Какая игра могла бы учить дружбе? — 哪种游戏可以教会友谊？(nǎ zhǒng yóuxì kěyǐ jiào huì yǒuyì?)',
      'Придумай новое слово и его значение. — 创作一个新词和它的意思。(chuàngzuò yí gè xīn cí hé tā de yìsi.)'
    ]
  },
  {
    color: '#6ee7ff',
    name: 'Голубой — 天蓝 (tiānlán)',
    category: 'Факты о себе — 关于自己 (guānyú zìjǐ)',
    questions: [
      'Какой самый смешной случай с тобой произошёл? — 你遇到过最搞笑的事情是什么？(nǐ yùdào guò zuì gǎoxiào de shìqing shì shénme?)',
      'За что ты гордишься собой в последнее время? — 最近你为自己哪些事感到自豪？(zuìjìn nǐ wèi zìjǐ nǎxiē shì gǎndào zìháo?)',
      'Какое у тебя самое любимое время года и почему? — 你最喜欢的季节是什么，为什么？(nǐ zuì xǐhuān de jìjié shì shénme, wèishénme?)',
      'Какая привычка помогает тебе быть лучше? — 哪种习惯帮助你变得更好？(nǎ zhǒng xíguàn bāngzhù nǐ biàn de gèng hǎo?)',
      'Какой предмет ты чаще всего носишь с собой? — 你最常随身带的物品是什么？(nǐ zuì cháng suíshēn dài de wùpǐn shì shénme?)',
      'Что ты любишь делать, когда остаёшься один(одна)? — 你一个人时喜欢做什么？(nǐ yí gè rén shí xǐhuān zuò shénme?)',
      'Какое блюдо ты мог(ла) бы есть хоть каждый день? — 哪道菜你可以天天吃？(nǎ dào cài nǐ kěyǐ tiāntiān chī?)',
      'Какой фильм или мультфильм ты пересматриваешь? — 哪部电影或动画你会反复看？(nǎ bù diànyǐng huò dònghuà nǐ huì fǎnfù kàn?)',
      'Какая игра у тебя ассоциируется с детством? — 哪款游戏让你想起童年？(nǎ kuǎn yóuxì ràng nǐ xiǎngqǐ tóngnián?)',
      'Какая песня у тебя в плейлисте всегда? — 你的歌单里一直有哪首歌？(nǐ de gēdān lǐ yìzhí yǒu nǎ shǒu gē?)',
      'Что тебя обычно радует в обычный день? — 平常的一天里，什么通常让你开心？(píngcháng de yì tiān lǐ, shénme tōngcháng ràng nǐ kāixīn?)',
      'Какое место ты считаешь своим? — 你把哪个地方当作自己的地方？(nǐ bǎ nǎ gè dìfang dāngzuò zìjǐ de dìfang?)',
      'Что тебя смешит сильнее всего? — 什么事情最能逗你笑？(shénme shìqing zuì néng dòu nǐ xiào?)',
      'Какой предмет в школе/университете тебе нравился больше всего? — 在学校/大学你最喜欢哪门课？(zài xuéxiào/dàxué nǐ zuì xǐhuān nǎ mén kè?)',
      'Какой навык ты хотел(а) бы развить? — 你想培养哪项技能？(nǐ xiǎng péiyǎng nǎ xiàng jìnéng?)',
      'Какая у тебя самая любимая книга? — 你最喜欢的书是哪本？(nǐ zuì xǐhuān de shū shì nǎ běn?)',
      'Что ты делаешь лучше всего? — 你最擅长做什么？(nǐ zuì shàncháng zuò shénme?)',
      'Какое хобби ты бы хотел(а) попробовать? — 你想尝试什么爱好？(nǐ xiǎng chángshì shénme àihào?)',
      'Какой был самый неожиданный комплимент, который ты получил(а)? — 你收到过最意外的夸奖是什么？(nǐ shōudào guò zuì yìwài de kuājiǎng shì shénme?)',
      'Чего ты больше всего ждёшь в ближайшее время? — 近期你最期待什么？(jìnqī nǐ zuì qīdài shénme?)',
      'Какую привычку ты хочешь оставить в прошлом? — 你想把哪种习惯留在过去？(nǐ xiǎng bǎ nǎ zhǒng xíguàn liú zài guòqù?)',
      'Какой подарок ты запомнил(а) навсегда? — 哪份礼物你一直记得？(nǎ fèn lǐwù nǐ yìzhí jìde?)',
      'Какое качество в себе ты ценишь? — 你最看重自己哪种品质？(nǐ zuì kànzhòng zìjǐ nǎ zhǒng pǐnzhì?)',
      'Какое у тебя любимое слово? — 你最喜欢的一个词是什么？(nǐ zuì xǐhuān de yí gè cí shì shénme?)',
      'Какое время суток тебе приятнее всего? — 一天里你最喜欢哪段时间？(yì tiān lǐ nǐ zuì xǐhuān nǎ duàn shíjiān?)',
      'Кто тебя вдохновляет? — 谁最能激励你？(shéi zuì néng jīlì nǐ?)',
      'Какое достижение для тебя самое значимое? — 对你来说最重要的成就是什么？(duì nǐ láishuō zuì zhòngyào de chéngjiù shì shénme?)',
      'Какой цвет тебе кажется самым уютным? — 哪种颜色让你觉得最温暖？(nǎ zhǒng yánsè ràng nǐ juéde zuì wēnnuǎn?)',
      'Какая традиция в твоей семье тебе нравится? — 你家里哪一项传统你最喜欢？(nǐ jiālǐ nǎ yí xiàng chuántǒng nǐ zuì xǐhuān?)',
      'Что тебе помогает быстрее расслабиться? — 什么能让你更快放松？(shénme néng ràng nǐ gèng kuài fàngsōng?)'
    ]
  },
  {
    color: '#ffd166',
    name: 'Жёлтый — 黄色 (huángsè)',
    category: 'Смелость — 勇气 (yǒngqì)',
    questions: [
      'Что бы ты сделал(а), если бы не боялся(ась)? — 如果你不害怕，你会做什么？(rúguǒ nǐ bù hàipà, nǐ huì zuò shénme?)',
      'Какая мечта требует от тебя смелости? — 哪一个梦想需要你的勇气？(nǎ yí gè mèngxiǎng xūyào nǐ de yǒngqì?)',
      'Когда ты в последний раз выходил(а) из зоны комфорта? — 你上次走出舒适区是什么时候？(nǐ shàng cì zǒuchū shūshìqū shì shénme shíhòu?)',
      'Что бы ты сказал(а) себе из прошлого? — 你会对过去的自己说什么？(nǐ huì duì guòqù de zìjǐ shuō shénme?)',
      'Какой поступок в жизни был для тебя самым смелым? — 你人生中最勇敢的行为是什么？(nǐ rénshēng zhōng zuì yǒnggǎn de xíngwéi shì shénme?)',
      'Чему ты хочешь научиться, но пока боишься? — 你想学什么，但现在还有点害怕？(nǐ xiǎng xué shénme, dàn xiànzài hái yǒudiǎn hàipà?)',
      'Какой страх ты хотел(а) бы преодолеть первым? — 你最想先克服的恐惧是什么？(nǐ zuì xiǎng xiān kèfú de kǒngjù shì shénme?)',
      'Что бы ты попробовал(а) сделать на публике? — 你愿意在公众面前尝试做什么？(nǐ yuànyì zài gōngzhòng miànqián chángshì zuò shénme?)',
      'Когда ты в последний раз защищал(а) свою точку зрения? — 你上次维护自己观点是什么时候？(nǐ shàng cì wéihù zìjǐ guāndiǎn shì shénme shíhòu?)',
      'Что для тебя значит быть смелым? — 对你来说，勇敢意味着什么？(duì nǐ láishuō, yǒnggǎn yìwèizhe shénme?)',
      'Какой вызов ты бы принял(а) на этой неделе? — 这周你愿意接受什么挑战？(zhè zhōu nǐ yuànyì jiēshòu shénme tiǎozhàn?)',
      'Какая фраза помогает тебе не сдаваться? — 哪句话能让你不放弃？(nǎ jù huà néng ràng nǐ bù fàngqì?)',
      'Что бы ты сделал(а), если бы у тебя было больше уверенности? — 如果你更有自信，你会做什么？(rúguǒ nǐ gèng yǒu zìxìn, nǐ huì zuò shénme?)',
      'Когда ты в последний раз попросил(а) о помощи? — 你上次请求帮助是什么时候？(nǐ shàng cì qǐngqiú bāngzhù shì shénme shíhòu?)',
      'Какой риск был оправданным в твоей жизни? — 你人生中哪次冒险是值得的？(nǐ rénshēng zhōng nǎ cì màoxiǎn shì zhídé de?)',
      'Как ты поддерживаешь себя, когда страшно? — 你害怕的时候怎么支持自己？(nǐ hàipà de shíhòu zěnme zhīchí zìjǐ?)',
      'Что нового ты хотел(а) бы попробовать прямо сегодня? — 今天你想尝试什么新东西？(jīntiān nǐ xiǎng chángshì shénme xīn dōngxi?)',
      'Какой поступок друга вдохновил тебя на смелость? — 朋友的哪件事让你变得更勇敢？(péngyǒu de nǎ jiàn shì ràng nǐ biàn de gèng yǒnggǎn?)',
      'Какой выбор требовал от тебя честности? — 哪次选择需要你诚实面对？(nǎ cì xuǎnzé xūyào nǐ chéngshí miànduì?)',
      'Где ты бы хотел(а) выступить, если бы мог(ла)? — 如果可以，你想在哪里登台表演？(rúguǒ kěyǐ, nǐ xiǎng zài nǎlǐ dēngtái biǎoyǎn?)',
      'Что бы ты сказал(а) человеку, который сомневается в себе? — 你会对怀疑自己的人说什么？(nǐ huì duì huáiyí zìjǐ de rén shuō shénme?)',
      'Когда ты в последний раз говорил(а) «нет»? — 你上次说“不”是什么时候？(nǐ shàng cì shuō “bù” shì shénme shíhòu?)',
      'Что для тебя важнее: безопасность или риск? — 对你更重要的是安全还是冒险？(duì nǐ gèng zhòngyào de shì ānquán háishì màoxiǎn?)',
      'Какое смелое решение ты бы принял(а) в игре? — 在游戏里你会做什么勇敢的决定？(zài yóuxì lǐ nǐ huì zuò shénme yǒnggǎn de juédìng?)',
      'Что бы ты сделал(а) первым делом в новом городе? — 到新城市你首先会做什么？(dào xīn chéngshì nǐ shǒuxiān huì zuò shénme?)',
      'Какой разговор ты давно откладываешь? — 你一直在拖延的谈话是什么？(nǐ yìzhí zài tuōyán de tánhuà shì shénme?)',
      'Если бы ты мог(ла) попробовать экстремальный спорт, какой? — 如果可以尝试极限运动，你会选哪一种？(rúguǒ kěyǐ chángshì jíxiàn yùndòng, nǐ huì xuǎn nǎ yì zhǒng?)',
      'Что тебя чаще всего останавливает? — 什么最常阻止你？(shénme zuì cháng zǔzhǐ nǐ?)',
      'Какой шаг может стать твоим прорывом? — 哪一步可能成为你的突破？(nǎ yí bù kěnéng chéngwéi nǐ de tūpò?)',
      'Какое смелое желание у тебя есть сейчас? — 你现在有什么勇敢的愿望？(nǐ xiànzài yǒu shénme yǒnggǎn de yuànwàng?)'
    ]
  },
  {
    color: '#9b5de5',
    name: 'Фиолетовый — 紫色 (zǐsè)',
    category: 'Фантазия — 想象力 (xiǎngxiàng lì)',
    questions: [
      'Какая вещь должна быть в твоём секретном убежище? — 你的秘密基地里必须有什么东西？(nǐ de mìmì jīdì lǐ bìxū yǒu shénme dōngxi?)',
      'Если бы ты был(а) героем сказки, как бы она называлась? — 如果你是童话 героя，这个故事会叫什么？(rúguǒ nǐ shì tónghuà yīngxióng, zhège gùshì huì jiào shénme?)',
      'Придумай новое правило для нашей игры. — 为我们的游戏创作一个新规则。(wèi wǒmen de yóuxì chuàngzuò yí gè xīn guīzé.)',
      'Что бы ты взял(а) на необитаемый остров? — 你会带什么去无人岛？(nǐ huì dài shénme qù wúrén dǎo?)',
      'Как выглядела бы башня, если бы была живой? — 如果塔是活的，它会长什么样？(rúguǒ tǎ shì huó de, tā huì zhǎng shénme yàng?)',
      'Если бы палочки ожили, о чём бы они спорили? — 如果木条活了，它们会争论什么？(rúguǒ mùtiáo huó le, tāmen huì zhēnglùn shénme?)',
      'Какой мир ты бы построил(а) из цветных палочек? — 你会用彩色木条搭建什么世界？(nǐ huì yòng cǎisè mùtiáo dājiàn shénme shìjiè?)',
      'Какая волшебная способность у твоей башни? — 你的塔有什么魔法能力？(nǐ de tǎ yǒu shénme mófǎ nénglì?)',
      'Придумай имя для хранителя башни. — 给塔的守护者起个名字。(gěi tǎ de shǒuhùzhě qǐ gè míngzì.)',
      'Если бы цвета были персонажами, кто бы кем был? — 如果颜色是人物，他们会是谁？(rúguǒ yánsè shì rénwù, tāmen huì shì shéi?)',
      'Какой необычный транспорт ты бы изобрёл(а)? — 你会发明什么特别的交通工具？(nǐ huì fāmíng shénme tèbié de jiāotōng gōngjù?)',
      'Если бы ты мог(ла) менять погоду, что бы выбрал(а)? — 如果你可以改变天气，你会选择什么？(rúguǒ nǐ kěyǐ gǎibiàn tiānqì, nǐ huì xuǎn zé shénme?)',
      'Какой была бы школа для волшебников? — 魔法学校会是什么样？(mófǎ xuéxiào huì shì shénme yàng?)',
      'Придумай название для города на облаках. — 给云端城市起个名字。(gěi yúnduān chéngshì qǐ gè míngzì.)',
      'Какой предмет в твоём доме стал бы магическим? — 你家里哪个 предмет会变成魔法的？(nǐ jiālǐ nǎ gè wùjiàn huì biàn chéng mófǎ de?)',
      'Если бы ты мог(ла) разговаривать с животными, что бы спросил(а)? — 如果你能和动物 разговаривать，你会问什么？(rúguǒ nǐ néng hé dòngwù liáotiān, nǐ huì wèn shénme?)',
      'Что бы было в твоём чемодане путешественника во времени? — 你的时间旅行箱里会有什么？(nǐ de shíjiān lǚxíng xiāng lǐ huì yǒu shénme?)',
      'Опиши планету, где всё сделано из палочек. — 描述一个一切都是木条做成的星球。(miáoshù yí gè yíqiè dōu shì mùtiáo zuòchéng de xīngqiú.)',
      'Какая сказка могла бы стать игрой? — 哪部童话可以变成游戏？(nǎ bù tónghuà kěyǐ biàn chéng yóuxì?)',
      'Придумай новое созвездие и его название. — 创作一个新的星座和它的名字。(chuàngzuò yí gè xīn de xīngzuò hé tā de míngzì.)',
      'Если бы ты придумал(а) свой язык, как бы он звучал? — 如果你创作自己的语言，它会如何 звучать？(rúguǒ nǐ chuàngzuò zìjǐ de yǔyán, tā huì rúhé fāyīn?)',
      'Какой персонаж мог бы жить в твоей башне? — 哪个人物可以住在你的塔里？(nǎ gè rénwù kěyǐ zhù zài nǐ de tǎ lǐ?)',
      'Что бы ты загадал(а) у волшебной башни? — 你会向魔法塔许什么愿？(nǐ huì xiàng mófǎ tǎ xǔ shénme yuàn?)',
      'Если бы твой день был фильмом, каким жанром? — 如果你的一天是一部电影，会是哪个类型？(rúguǒ nǐ de yì tiān shì yí bù diànyǐng, huì shì nǎ gè lèixíng?)',
      'Какая магическая еда существует в твоей фантазии? — 在你的想象中有什么魔法食物？(zài nǐ de xiǎngxiàng zhōng yǒu shénme mófǎ shíwù?)',
      'Что бы сделал(а) твой двойник из параллельной вселенной? — 来自平行宇宙的你会做什么？(láizì píngxíng yǔzhòu de nǐ huì zuò shénme?)',
      'Придумай способ телепортации в твоём мире. — 创作你世界里的传送方式。(chuàngzuò nǐ shìjiè lǐ de chuánsòng fāngshì.)',
      'Если бы у тебя был дракон, как бы его звали? — 如果你有一条龙，你会怎么叫它？(rúguǒ nǐ yǒu yì tiáo lóng, nǐ huì jiào tā shénme?)',
      'Какая необычная профессия есть в мире мечты? — 在梦想世界里有什么特别的职业？(zài mèngxiǎng shìjiè lǐ yǒu shénme tèbié de zhíyè?)',
      'Придумай новое существо и его привычки. — 创作一种新的生物和它的习性。(chuàngzuò yì zhǒng xīn de shēngwù hé tā de xíxìng.)'
    ]
  },
  {
    color: '#06d6a0',
    name: 'Зелёный — 绿色 (lǜsè)',
    category: 'Дружба — 友谊 (yǒuyì)',
    questions: [
      'Какой поступок друга ты запомнил(а) навсегда? — 你永远记得朋友的哪件事？(nǐ yǒngyuǎn jìde péngyǒu de nǎ jiàn shì?)',
      'Как можно поддержать друга, когда ему грустно? — 当朋友难过时，你可以怎么支持他？(dāng péngyǒu nánguò shí, nǐ kěyǐ zěnme zhīchí tā?)',
      'Что тебе нравится в людях больше всего? — 你最喜欢人们身上的什么？(nǐ zuì xǐhuān rénmen shēnshang de shénme?)',
      'Какая совместная игра самая весёлая? — 哪种一起玩的游戏最有趣？(nǎ zhǒng yìqǐ wán de yóuxì zuì yǒuqù?)',
      'Какой лучший совет тебе дал друг? — 朋友给过你最好的建议是什么？(péngyǒu gěi guò nǐ zuì hǎo de jiànyì shì shénme?)',
      'Как ты показываешь, что тебе важен человек? — 你怎么表达一个人对你很重要？(nǐ zěnme biǎodá yí gè rén duì nǐ hěn zhòngyào?)',
      'Какая традиция у тебя есть с друзьями? — 你和朋友有什么传统？(nǐ hé péngyǒu yǒu shénme chuántǒng?)',
      'Что делает команду по-настоящему сильной? — 什么让团队真正强大？(shénme ràng tuánduì zhēnzhèng qiángdà?)',
      'Как ты выбираешь, кому доверять? — 你如何决定信任谁？(nǐ rúhé juédìng xìnrèn shéi?)',
      'Что бы ты хотел(а) сказать своим друзьям прямо сейчас? — 你现在想对朋友说什么？(nǐ xiànzài xiǎng duì péngyǒu shuō shénme?)',
      'Какой комплимент другу тебе нравится больше всего? — 你最喜欢听到朋友什么样的夸奖？(nǐ zuì xǐhuān tīngdào péngyǒu shénme yàng de kuājiǎng?)',
      'Какая история с друзьями всегда смешит? — 哪段和朋友的故事总是让你笑？(nǎ duàn hé péngyǒu de gùshì zǒng shì ràng nǐ xiào?)',
      'Что помогает помириться после ссоры? — 吵架后什么能帮助和好？(chǎojià hòu shénme néng bāngzhù héhǎo?)',
      'Какая совместная цель вдохновляет тебя? — 哪种共同目标让你有动力？(nǎ zhǒng gòngtóng mùbiāo ràng nǐ yǒu dònglì?)',
      'Какой друг учит тебя чему-то новому? — 哪个朋友教会你新东西？(nǎ gè péngyǒu jiàohuì nǐ xīn dōngxi?)',
      'Как ты узнаёшь, что тебя понимают? — 你怎么知道别人理解你？(nǐ zěnme zhīdào biérén lǐjiě nǐ?)',
      'Что ты ценишь в дружбе больше всего? — 你在友谊中最看重什么？(nǐ zài yǒuyì zhōng zuì kànzhòng shénme?)',
      'Какой момент дружбы ты бы хотел(а) повторить? — 你想重复友谊里的哪一刻？(nǐ xiǎng chóngfù yǒuyì lǐ de nǎ yí kè?)',
      'Как ты поддерживаешь друга, когда он ошибся? — 朋友犯错时你怎么支持他？(péngyǒu fàncuò shí nǐ zěnme zhīchí tā?)',
      'Что бы ты сделал(а), если бы друг забыл про твоё событие? — 如果朋友忘了你的事件，你会怎么做？(rúguǒ péngyǒu wàng le nǐ de shìjiàn, nǐ huì zěnme zuò?)',
      'Какие качества нужны идеальному напарнику? — 理想的搭档需要哪些品质？(lǐxiǎng de dādàng xūyào nǎxiē pǐnzhì?)',
      'Какой твой любимый способ проводить время с друзьями? — 你最喜欢和朋友一起怎么度过时间？(nǐ zuì xǐhuān hé péngyǒu yìqǐ zěnme dùguò shíjiān?)',
      'Кому ты доверяешь хранить секреты? — 你会把秘密交给谁保管？(nǐ huì bǎ mìmì jiāo gěi shéi bǎoguǎn?)',
      'Как ты радуешь друзей в их день рождения? — 朋友过生日时你怎么让他们开心？(péngyǒu guò shēngrì shí nǐ zěnme ràng tāmen kāixīn?)',
      'Что делает общение с человеком лёгким? — 什么让和一个人聊天变得轻松？(shénme ràng hé yí gè rén liáotiān biàn de qīngsōng?)',
      'Какое доброе дело ты хотел(а) бы сделать вместе с друзьями? — 你想和朋友一起做什么善事？(nǐ xiǎng hé péngyǒu yìqǐ zuò shénme shànshì?)',
      'Что нового ты хотел(а) бы попробовать с друзьями? — 你想和朋友一起尝试什么新东西？(nǐ xiǎng hé péngyǒu yìqǐ chángshì shénme xīn dōngxi?)',
      'Как ты понимаешь, что дружба настоящая? — 你怎么知道友谊是真实的？(nǐ zěnme zhīdào yǒuyì shì zhēnshí de?)',
      'Что бы ты хотел(а) изменить в нашей игре, чтобы всем было веселее? — 你想在我们的游戏里改什么，让大家更开心？(nǐ xiǎng zài wǒmen de yóuxì lǐ gǎi shénme, ràng dàjiā gèng kāixīn?)',
      'Какой самый тёплый момент дружбы у тебя был? — 你有过最温暖的友谊时刻是什么？(nǐ yǒu guò zuì wēnnuǎn de yǒuyì shíkè shì shénme?)'
    ]
  },
  {
    color: '#f79824',
    name: 'Оранжевый — 橙色 (chéngsè)',
    category: 'Приключения — 冒险 (màoxiǎn)',
    questions: [
      'Куда бы ты отправился(ась) прямо сейчас? — 如果现在就出发，你会去哪里？(rúguǒ xiànzài jiù chūfā, nǐ huì qù nǎlǐ?)',
      'Какая поездка была самой запоминающейся? — 哪次旅行最难忘？(nǎ cì lǚxíng zuì nánwàng?)',
      'Если бы у тебя была машина времени, куда бы ты поехал(а)? — 如果你有时间机器，你会去哪里？(rúguǒ nǐ yǒu shíjiān jīqì, nǐ huì qù nǎlǐ?)',
      'Какое новое место ты хочешь увидеть? — 你想看到哪个新地方？(nǐ xiǎng kàndào nǎ gè xīn dìfang?)',
      'Какой квест ты бы придумал(а) для друзей? — 你会为朋友设计什么任务？(nǐ huì wèi péngyǒu shèjì shénme rènwù?)',
      'Если бы ты мог(ла) путешествовать бесплатно, куда бы поехал(а)? — 如果你可以免费旅行，你会去哪里？(rúguǒ nǐ kěyǐ miǎnfèi lǚxíng, nǐ huì qù nǎlǐ?)',
      'Какая прогулка была самой необычной? — 哪次散步最特别？(nǎ cì sànbù zuì tèbié?)',
      'Что бы ты взял(а) с собой в большое путешествие? — 你长途旅行会带什么？(nǐ chángtú lǚxíng huì dài shénme?)',
      'Какой приключенческий фильм тебе нравится? — 你喜欢哪部冒险电影？(nǐ xǐhuān nǎ bù màoxiǎn diànyǐng?)',
      'Какое место на карте кажется тебе загадочным? — 地图上哪个地方让你觉得神秘？(dìtú shàng nǎ gè dìfang ràng nǐ juéde shénmì?)',
      'Каким был бы твой идеальный маршрут на выходные? — 你的理想周末路线会是什么样？(nǐ de lǐxiǎng zhōumò lùxiàn huì shì shénme yàng?)',
      'Какой город ты бы хотел(а) исследовать пешком? — 你想步行探索哪个城市？(nǐ xiǎng bùxíng tànsuǒ nǎ gè chéngshì?)',
      'Что для тебя значит слово «приключение»? — “冒险”这个词对你意味着什么？(“màoxiǎn” zhège cí duì nǐ yìwèizhe shénme?)',
      'Какая история приключений могла бы стать книгой? — 哪段冒险故事可以写成书？(nǎ duàn màoxiǎn gùshì kěyǐ xiě chéng shū?)',
      'Какой природный объект ты мечтаешь увидеть? — 你梦想看到哪个自然景观？(nǐ mèngxiǎng kàn dào nǎ gè zìrán jǐngguān?)',
      'Если бы ты был(а) капитаном корабля, куда бы поплыл(а)? — 如果你是船长，你会航行到哪里？(rúguǒ nǐ shì chuánzhǎng, nǐ huì hángxíng dào nǎlǐ?)',
      'Какая игра на свежем воздухе самая весёлая? — 哪种户外游戏最有趣？(nǎ zhǒng hùwài yóuxì zuì yǒuqù?)',
      'Что бы ты сделал(а) в первый день в новой стране? — 在新国家第一天你会做什么？(zài xīn guójiā dì yì tiān nǐ huì zuò shénme?)',
      'Какая самая смелая дорога у тебя была? — 你走过最勇敢的一段路是什么？(nǐ zǒu guò zuì yǒnggǎn de yí duàn lù shì shénme?)',
      'Если бы ты нашёл(ла) карту сокровищ, куда бы пошёл(ла)? — 如果你找到藏宝图，你会去哪里？(rúguǒ nǐ zhǎodào cángbǎotú, nǐ huì qù nǎlǐ?)',
      'Какой необычный транспорт ты бы выбрал(а) для путешествия? — 旅行时你会选什么特别的交通工具？(lǚxíng shí nǐ huì xuǎn shénme tèbié de jiāotōng gōngjù?)',
      'Какая ночь под звёздами тебе запомнилась? — 哪一晚在星空下让你难忘？(nǎ yì wǎn zài xīngkōng xià ràng nǐ nánwàng?)',
      'Что бы ты исследовал(а) в своём городе? — 你会在自己的城市里探索什么？(nǐ huì zài zìjǐ de chéngshì lǐ tànsuǒ shénme?)',
      'Какое приключение ты бы хотел(а) прожить с друзьями? — 你想和朋友一起经历什么冒险？(nǐ xiǎng hé péngyǒu yìqǐ jīnglì shénme màoxiǎn?)',
      'Какой элемент нужен для идеального похода? — 理想的徒步旅行需要什么元素？(lǐxiǎng de túbù lǚxíng xūyào shénme yuánsù?)',
      'Если бы ты мог(ла) жить в палатке неделю, где бы это было? — 如果你可以在帐篷里住一周，会在哪里？(rúguǒ nǐ kěyǐ zài zhàngpéng lǐ zhù yì zhōu, huì zài nǎlǐ?)',
      'Какой вид спорта похож на приключение? — 哪种运动像一次冒险？(nǎ zhǒng yùndòng xiàng yí cì màoxiǎn?)',
      'Какая самая красивая дорога, которую ты видел(а)? — 你见过最美的路是哪一条？(nǐ jiàn guò zuì měi de lù shì nǎ yì tiáo?)',
      'Что бы ты сделал(а), если бы заблудился(ась) в лесу? — 如果你在森林里迷路，你会做什么？(rúguǒ nǐ zài sēnlín lǐ mílù, nǐ huì zuò shénme?)',
      'Какой следующий шаг твоего большого приключения? — 你的大冒险的下一步是什么？(nǐ de dà màoxiǎn de xià yí bù shì shénme?)'
    ]
  }
];

const questionText = document.getElementById('question-text');
const categoryChip = document.getElementById('current-category');
const colorGrid = document.getElementById('color-grid');
const markAnsweredBtn = document.getElementById('mark-answered');
const newQuestionBtn = document.getElementById('new-question');
const randomColorBtn = document.getElementById('next-question');
const randomQuestionBtn = document.getElementById('random-question');

let currentCategory = null;
let currentQuestion = null;

const getRandomItem = (items) => items[Math.floor(Math.random() * items.length)];

const parseBilingual = (text) => {
  const parts = text.split(' — ');
  const ru = parts[0] || '';
  const rest = parts[1] || '';
  const pinyinMatch = rest.match(/\(([^)]+)\)\s*$/);
  const pinyin = pinyinMatch ? pinyinMatch[1] : '';
  const cn = pinyinMatch ? rest.replace(pinyinMatch[0], '').trim() : rest.trim();
  return { ru, cn, pinyin };
};

const renderBilingual = ({ ru, cn, pinyin }, withPinyin = true) => {
  return `
    <span class="text-ru">${ru}</span>
    <span class="text-cn">${cn}</span>
    ${withPinyin ? `<span class="text-pinyin">${pinyin}</span>` : ''}
  `;
};

const setQuestion = (category) => {
  const question = getRandomItem(category.questions);
  currentCategory = category;
  currentQuestion = question;
  const q = parseBilingual(question);
  questionText.innerHTML = renderBilingual(q);

  const name = parseBilingual(category.name);
  const cat = parseBilingual(category.category);
  categoryChip.innerHTML = `
    <span class="chip-title">${name.ru} · ${cat.ru}</span>
    <span class="chip-sub">${name.cn} · ${cat.cn}</span>
    <span class="chip-pinyin">${name.pinyin} · ${cat.pinyin}</span>
  `;
  categoryChip.style.background = `${category.color}26`;
  categoryChip.style.color = category.color;
  markAnsweredBtn.disabled = false;
  newQuestionBtn.disabled = false;
};

const buildColorGrid = () => {
  colorGrid.innerHTML = '';
  categories.forEach((category) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'color-item';
    card.style.background = `${category.color}1a`;
    card.innerHTML = `
      <span class="color-swatch" style="background:${category.color}"></span>
      <span class="color-name">${category.name}</span>
      <span class="color-category">${category.category}</span>
    `;
    card.addEventListener('click', () => setQuestion(category));
    colorGrid.appendChild(card);
  });
};

markAnsweredBtn.addEventListener('click', () => {
  if (!currentCategory) return;
  questionText.innerHTML = renderBilingual({
    ru: 'Отлично! Теперь выберите следующий цвет.',
    cn: '太好了！请选择下一个颜色。',
    pinyin: 'tài hǎo le! qǐng xuǎn zé xià yí gè yánsè.'
  });
  currentCategory = null;
  currentQuestion = null;
  categoryChip.textContent = 'Категория не выбрана';
  categoryChip.style.background = 'rgba(255, 181, 69, 0.2)';
  categoryChip.style.color = 'var(--accent)';
  markAnsweredBtn.disabled = true;
  newQuestionBtn.disabled = true;
});

newQuestionBtn.addEventListener('click', () => {
  if (!currentCategory) return;
  setQuestion(currentCategory);
});

randomColorBtn.addEventListener('click', () => {
  const category = getRandomItem(categories);
  setQuestion(category);
});

randomQuestionBtn.addEventListener('click', () => {
  const category = getRandomItem(categories);
  setQuestion(category);
});

buildColorGrid();
