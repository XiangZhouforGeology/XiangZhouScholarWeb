export const exploration = {
  crust: {
    zh: {
      question: '花岗岩中的片麻岩，如何记录深地壳的历史？',
      legend: ['上地壳', '下地壳', '上地幔'],
      steps: [
        ['从露头找岩石', '在拉萨地体，花岗岩中的片麻岩包体为研究深部地壳提供了样品。先观察包体与寄主岩的接触关系，判断哪些岩石被岩浆带到了浅部。', '浅色花岗岩在地表出露，可以在露头上寻找它携带的岩石碎块。'],
        ['从岩石看矿物', '在薄片里观察矿物如何接触、交代和变形。矿物组合和结构有助于识别岩石曾经历的变质与岩浆作用。', '花岗岩中的深色片麻岩包体，保存了深部地壳的矿物和结构。'],
        ['把事件排出先后', '锆石的核与边可能保留不同的生长事件。结合锆石 U–Pb 年代和同位素信息，可以检验哪些记录来自更早的地壳，哪些形成于后期。', '放大的锆石剖面显示核与边。分别测年可以比较两者的形成时间。'],
      ],
      exercise: '你会怎样检验这块岩石是否经历过多期改造？',
      choices: [
        ['只测寄主花岗岩的年龄', '寄主岩的年龄有助于限定岩浆活动的时间。更早的包体历史还需要从包体自身的矿物和年龄记录中寻找。'],
        ['对比包体中锆石的核与边', '先用显微图像辨认生长结构，再分别测年，并用岩相学和同位素证据判断各组年龄对应的地质事件。'],
      ],
    },
    en: {
      question: 'How can gneiss inside granite record the history of the deep crust?',
      legend: ['Upper crust', 'Lower crust', 'Upper mantle'],
      steps: [
        ['Start at the outcrop', 'Gneiss xenoliths enclosed in granite from the Lhasa terrane provide samples of the deep crust. Their contacts with the host rock help establish which rocks magma carried to shallower levels.', 'Look where the pale granite reaches the surface. The outcrop may expose fragments carried up from depth.'],
        ['Read the minerals', 'Under the microscope, mineral contacts, reaction textures, and deformation help distinguish metamorphic and magmatic events.', 'The dark gneiss fragment inside the granite preserves minerals and textures from the deep crust.'],
        ['Put events in order', 'Zircon cores and rims can record separate growth events. U–Pb ages and isotopic evidence help distinguish inherited material from later additions.', 'The enlarged zircon shows a core and a rim. Dating them separately lets us compare when they formed.'],
      ],
      exercise: 'How would you test whether the rock was modified more than once?',
      choices: [
        ['Date the host granite alone', 'The age of the host constrains the timing of magmatism. Earlier events in the xenolith are best tested using minerals and dates from the xenolith itself.'],
        ['Compare zircon cores and rims from the xenolith', 'Image the growth zones first, date them separately, and then use textures and isotopes to interpret the geological events each age represents.'],
      ],
    },
  },
  ridges: {
    zh: {
      question: '为什么有些洋中脊的海底能见到地幔岩？',
      legend: ['海水', '洋壳', '地幔'],
      steps: [
        ['观察海底断层', '在部分岩浆供给有限的扩张段，断层可使原本位于深处的地幔岩出露。慢速扩张的大西洋中脊与超慢速扩张的西南印度洋中脊提供了不同的研究场景。', '海底谷地一侧的倾斜线标出断层。断层活动可以让深部岩石出露。'],
        ['辨认地幔样品', '通过海底拖网和钻探获取的橄榄岩，可以检验海底出露的是洋壳岩石还是来自地幔的岩石，并识别后期蚀变。', '留意谷底附近的深绿色地幔岩。拖网和钻探样品能检验海底露出的是哪类岩石。'],
        ['追踪熔体通道', '大西洋中脊部分样品中的含铬铁矿纯橄岩脉，保存了熔体迁移及其与地幔岩石反应的线索。', '暖色虚线示意地幔中的熔体通道。部分岩石脉体保留了熔体通过的记录。'],
      ],
      exercise: '如果样品里有一条纯橄岩脉，你会优先看什么？',
      choices: [
        ['比较脉体与围岩的矿物', '对比矿物组成、结构和成分变化，可以检验纯橄岩脉是否记录了熔体与围岩的反应。'],
        ['从脉体宽度推断扩张速率', '脉宽提供局部几何信息。板块扩张速率还需要用区域尺度的海底测量或板块运动资料约束。'],
      ],
    },
    en: {
      question: 'Why are mantle rocks exposed on some mid-ocean ridges?',
      legend: ['Seawater', 'Oceanic crust', 'Mantle'],
      steps: [
        ['Look for seafloor faults', 'In some magma-poor spreading segments, faulting exposes rocks that were once deep below the seafloor. The slow-spreading Mid-Atlantic Ridge and ultraslow-spreading Southwest Indian Ridge provide different settings to investigate.', 'The inclined line marks a fault along the ridge valley. Faulting can expose rocks from depth.'],
        ['Identify the mantle rock', 'Peridotite sampled by dredging and drilling helps distinguish mantle exposures from oceanic crust and identify later alteration.', 'Note the green mantle near the valley floor. Dredging and drilling can test which rocks crop out at the seafloor.'],
        ['Trace a melt pathway', 'Chromite-bearing dunite veins in some Mid-Atlantic Ridge samples preserve clues to how melts migrated and reacted with surrounding mantle rocks.', 'The warm dashed lines mark paths through the mantle. Some veins preserve traces of melt passing through.'],
      ],
      exercise: 'What would you examine first if a sample contained a dunite vein?',
      choices: [
        ['Compare minerals in the vein and host rock', 'Changes in mineral assemblage, texture, and chemistry help test whether the vein records reaction between melt and its host.'],
        ['Infer the spreading rate from vein width', 'Vein width describes local geometry. A plate-spreading rate calls for regional seafloor or plate-motion evidence.'],
      ],
    },
  },
  subduction: {
    zh: {
      question: '流体和熔体穿过地幔时，会留下怎样的线索？',
      legend: ['俯冲板片', '地幔楔', '流体与熔体路径'],
      steps: [
        ['认识俯冲带', '俯冲板片可以释放含水流体。地质学家可以借助岩石中的反应产物，检验流体是否改造了上覆地幔。', '蓝灰色板片向下俯冲，板片上方是地幔楔。'],
        ['区分两类反应', '流体引起的蛇纹石化与硅酸盐熔体引起的熔–岩反应，可以留下不同的矿物与结构记录。研究时需要结合多种证据。', '蓝色虚线代表含水流体，暖色虚线代表硅酸盐熔体。两者可留下不同的矿物。'],
        ['寻找熔体运移通道', '北祁连玉石沟蛇绿岩保存了方辉橄榄岩与纯橄岩的组合。比较通道和邻近围岩中的矿物成分，有助于追踪弧前地幔中的熔体迁移和反应。', '暖色虚线穿过地幔楔，指向熔体易于集中的通道。'],
      ],
      exercise: '怎样检验纯橄岩通道是否集中输送过熔体？',
      choices: [
        ['只分析通道中心的一点', '单点能识别局部矿物成分，沿通道到围岩的对比更能检验反应范围和空间变化。'],
        ['从通道中心到两侧围岩做剖面', '沿剖面对比岩相、矿物化学和接触关系，可检验变化是否沿通道集中，并识别其他可能的改造过程。'],
      ],
    },
    en: {
      question: 'What clues do fluids and melts leave as they pass through the mantle?',
      legend: ['Subducting slab', 'Mantle wedge', 'Fluid and melt paths'],
      steps: [
        ['Locate the subducting plate', 'A subducting slab can release aqueous fluids. Reaction products in rocks help test whether fluids modified the mantle above it.', 'Follow the blue-grey slab down beneath the overlying mantle wedge.'],
        ['Recognise different reactions', 'Fluid-driven serpentinization and reactions between silicate melt and rock can leave different minerals and textures. Several lines of evidence help distinguish them.', 'Blue dashes mark aqueous fluids. Warm dashes mark silicate melt. Each can leave a different mineral record.'],
        ['Follow a melt channel', 'Harzburgite and dunite at Yushigou in the North Qilian ophiolite preserve clues to forearc processes. Comparing mineral chemistry in channels and surrounding rocks helps test how melts migrated and reacted.', 'Follow the warm dashed lines through the mantle wedge to see where melt can concentrate.'],
      ],
      exercise: 'How would you test whether a dunite channel focused melt flow?',
      choices: [
        ['Analyse one spot in the centre', 'A single spot identifies local mineral chemistry. Comparing the channel with the host rock better tests the extent and pattern of reaction.'],
        ['Sample across the channel and its margins', 'Compare textures, mineral chemistry, and contacts along the transect to test whether the change is concentrated near the channel and to identify other possible causes.'],
      ],
    },
  },
};
