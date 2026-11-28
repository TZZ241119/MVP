<script setup>
import { onMounted, ref } from 'vue'
import { useDetailLogic } from './DetailLogic.js'

const logic = useDetailLogic()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="2:411">
<div class="layer0" id="2:411" data-name="商品详情页" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
    <div class="layer20 layer21">
      <div class="div0">
        <div class="bg0 bg1"></div>
        <div class="layer160" id="2:411__layout" data-name="__layout">
          <div class="layer166 layer258" id="2:412" data-name="顶部导航栏" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="48.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="48.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer406 layer408"></div>
            <div class="bg0 bg7"></div>
            <div class="layer10" id="2:412__clip" data-name="__clip">
              <div class="layer20 layer73">
                <div class="layer412">
                  <div class="layer166 layer286" id="2:413" data-name="左侧信息" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,21" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="24.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer90">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:24px;box-sizing:border-box;width:356px;height:34px" id="2:413__layout" data-name="__layout">
                          <div class="layer166 layer259" id="2:414" data-name="品牌标识" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,21" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer74">
                              <div class="div0">
                                <div class="layer436" id="2:414__layout" data-name="__layout">
                                  <div class="layer166 layer260" id="2:415" data-name="品牌 Logo" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="48,21" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer75">
                                      <div class="div0">
                                        <div class="layer11" id="2:416" data-name="Rectangle" data-node-type="10">
                                          <div class="layer11">
                                            <div class="layer501"></div>
                                          </div>
                                        </div>
                                        <div class="layer538 layer580" id="2:417" data-name="Vector" data-node-type="6">
                                          <div class="layer12">
                                            <svg class="div1" width="10" height="10.3059" viewBox="0 0 10 10.3059">
                                              <use href="#p100" fill="#FFFFFF"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer581" id="2:418" data-name="Vector" data-node-type="6">
                                          <div class="layer16">
                                            <svg class="svg2" width="6.5205" height="5.7086" viewBox="-0.8603 -0.85 6.5205 5.7086">
                                              <use href="#p101" fill="#FFFFFF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer261" id="2:419" data-name="品牌名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="青蓝二手" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text452" data-pagx-text-part="1">{{
      text("青蓝二手")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer287" id="2:420" data-name="面包屑" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="184,30" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer91">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:8px;box-sizing:border-box;width:220px;height:16px" id="2:420__layout" data-name="__layout">
                                  <div class="layer166 layer265" id="2:421" data-name="路径 - 首页" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="首页" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
      text("首页")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer288" id="2:422" data-name="分隔 - 1" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="216,33" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer92">
                                      <div class="div0">
                                        <div class="layer538 layer589" id="2:423" data-name="Vector" data-node-type="6">
                                          <div class="layer17">
                                            <svg class="svg25" width="4.1234" height="7.3337" viewBox="-0.6668 -0.6668 4.1234 7.3337">
                                              <use href="#p143" fill="#C7D5E3"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer219" id="2:424" data-name="路径 - 闲置广场" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="闲置广场" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
      text("闲置广场")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer288" id="2:425" data-name="分隔 - 2" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="290,33" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer92">
                                      <div class="div0">
                                        <div class="layer538 layer589" id="2:426" data-name="Vector" data-node-type="6">
                                          <div class="layer17">
                                            <svg class="svg25" width="4.1234" height="7.3337" viewBox="-0.6668 -0.6668 4.1234 7.3337">
                                              <use href="#p143" fill="#C7D5E3"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer289" id="2:427" data-name="路径 - 商品标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="考研英语真题解析" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("考研英语真题解析")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer269" id="2:428" data-name="右侧工具栏" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1177,18" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer81">
                      <div class="div0">
                        <div class="layer438" id="2:428__layout" data-name="__layout">
                          <div class="layer166 layer181" id="2:429" data-name="发布闲置按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="18.000000" data-page-offset="1177,18" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="18.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer479"></div>
                            <div class="div2" id="2:429__clip_mask"></div>
                            <div style="position:absolute;width:108px;height:40px;clip-path:url(#clip144)" id="2:429__clip" data-name="__clip">
                              <div class="layer20 layer32">
                                <div class="layer782">
                                  <div class="layer166 layer182" id="2:430" data-name="加号图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1195,31" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer33">
                                      <div class="div0">
                                        <div class="layer538 layer541" id="2:431" data-name="Vector" data-node-type="6">
                                          <div class="layer3">
                                            <svg class="svg7" width="11.8217" height="11.8217" viewBox="-0.9109 -0.9109 11.8217 11.8217">
                                              <use href="#p14" fill="#FFFFFF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer183" id="2:432" data-name="发布按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="发布闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text29" data-pagx-text-part="1">{{
      text("发布闲置")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer169" id="2:433" data-name="用户头像" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1301,20" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer783"></div>
                            <div class="div2" id="2:433__clip_mask"></div>
                            <div style="position:absolute;clip-path:url(#clip145)" id="2:433__clip" data-name="__clip"></div>
                          </div>
                          <div class="layer166 layer184" id="2:434" data-name="用户名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="div1" data-pagx-text="林同学" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("林同学")
    }}</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="layer166 layer290" id="2:435" data-name="内容区" data-cocraft-height-size-type="fill" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="48.000000" data-page-offset="0,76" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="24.000000" data-stack-reverse-z-index="false" data-stack-padding-right="48.000000" data-stack-vertical-padding="32.000000" data-stack-padding-bottom="32.000000">
            <div class="layer20 layer93">
              <div class="div0">
                <div class="bg0 bg9"></div>
                <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:24px;box-sizing:border-box;width:1440px;height:900px;padding:32px 48px" id="2:435__layout" data-name="__layout">
                  <div class="layer166 layer291" id="2:436" data-name="上部区域" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,108" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="24.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer94">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;align-items:flex-start;gap:24px;box-sizing:border-box;width:1344px;height:460px" id="2:436__layout" data-name="__layout">
                          <div class="layer166 layer292" id="2:437" data-name="商品图区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,108" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer95">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:12px;box-sizing:border-box;width:620px;height:428px" id="2:437__layout" data-name="__layout">
                                  <div class="layer166 layer293" id="2:438" data-name="商品大图" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="48,108" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div style="position:absolute;top:0;left:0;width:620px;height:336px;background-image:url(assets/img146.png);background-position:center;background-repeat:no-repeat;border-radius:20px;background-size:cover"></div>
                                    <div class="div2" id="2:438__clip_mask"></div>
                                    <div style="position:absolute;clip-path:url(#clip147)" id="2:438__clip" data-name="__clip"></div>
                                  </div>
                                  <div class="layer166 layer294" id="2:439" data-name="缩略图列表" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,456" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer96">
                                      <div class="div0">
                                        <div style="position:absolute;display:flex;flex-direction:row;align-items:flex-start;gap:12px;box-sizing:border-box;width:620px;height:80px" id="2:439__layout" data-name="__layout">
                                          <div class="layer166 layer295" id="2:440" data-name="缩略图 - 1" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-page-offset="48,456" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer788"></div>
                                            <div class="div2" id="2:440__clip_mask"></div>
                                            <div style="position:absolute;clip-path:url(#clip149)" id="2:440__clip" data-name="__clip"></div>
                                          </div>
                                          <div class="layer166 layer295" id="2:441" data-name="缩略图 - 2" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-page-offset="206,456" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer788"></div>
                                            <div class="div2" id="2:441__clip_mask"></div>
                                            <div style="position:absolute;clip-path:url(#clip150)" id="2:441__clip" data-name="__clip"></div>
                                          </div>
                                          <div class="layer166 layer295" id="2:442" data-name="缩略图 - 3" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-page-offset="364,456" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer788"></div>
                                            <div class="div2" id="2:442__clip_mask"></div>
                                            <div style="position:absolute;clip-path:url(#clip151)" id="2:442__clip" data-name="__clip"></div>
                                          </div>
                                          <div class="layer166 layer295" id="2:443" data-name="缩略图 - 4" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-page-offset="522,456" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer788"></div>
                                            <div class="div2" id="2:443__clip_mask"></div>
                                            <div style="position:absolute;clip-path:url(#clip152)" id="2:443__clip" data-name="__clip"></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer296" id="2:444" data-name="信息区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="692,108" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer97">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:16px;box-sizing:border-box;width:700px;height:460px" id="2:444__layout" data-name="__layout">
                                  <div class="layer166 layer296" id="2:445" data-name="核心信息卡" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="28.000000" data-page-offset="692,108" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="18.000000" data-stack-reverse-z-index="false" data-stack-padding-right="28.000000" data-stack-vertical-padding="28.000000" data-stack-padding-bottom="28.000000">
                                    <div style="position:absolute;top:6px;left:0;width:700px;height:460px;filter:blur(10px);background-color:rgba(46,107,166,0.06);border-radius:20px"></div>
                                    <div style="position:absolute;top:0;left:0;width:700px;height:460px;background-color:#FFFFFF;border-radius:20px"></div>
                                    <div class="div2" id="2:445__clip_mask"></div>
                                    <div style="position:absolute;width:700px;height:460px;clip-path:url(#clip153)" id="2:445__clip" data-name="__clip">
                                      <div class="layer20 layer97">
                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;align-items:flex-start;gap:18px;box-sizing:border-box;width:700px;height:460px;padding:28px">
                                          <div class="layer166 layer297" id="2:446" data-name="标签行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,136" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer98">
                                              <div class="div0">
                                                <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:8px;box-sizing:border-box;width:184px;height:26px" id="2:446__layout" data-name="__layout">
                                                  <div class="layer166 layer298" id="2:447" data-name="标签 - 成色" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="720,136" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                                    <div style="position:absolute;top:0;left:0;width:51px;height:26px;background-color:#E8F2FE;border-radius:8px"></div>
                                                    <div class="div2" id="2:447__clip_mask"></div>
                                                    <div style="position:absolute;width:51px;height:26px;clip-path:url(#clip154)" id="2:447__clip" data-name="__clip">
                                                      <div class="layer20 layer99">
                                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;box-sizing:border-box;width:51px;height:26px;padding:0 10px">
                                                          <div class="layer166 layer299" id="2:448" data-name="文字 - 9 成新" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                            <div class="div1" data-pagx-text="9 成新" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text597" data-pagx-text-part="1">{{
      text("9 成新")
    }}</span></div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div class="layer166 layer300" id="2:449" data-name="标签 - 可小刀" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="779,136" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                                    <div style="position:absolute;top:0;left:0;width:53px;height:26px;background-color:#FFF2EC;border-radius:8px"></div>
                                                    <div class="div2" id="2:449__clip_mask"></div>
                                                    <div style="position:absolute;width:53px;height:26px;clip-path:url(#clip155)" id="2:449__clip" data-name="__clip">
                                                      <div class="layer20 layer100">
                                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;box-sizing:border-box;width:53px;height:26px;padding:0 10px">
                                                          <div class="layer166 layer301" id="2:450" data-name="文字 - 可小刀" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                            <div class="div1" data-pagx-text="可小刀" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#E7663A;font-family:'pagx-font-f2';font-size:11px;line-height:1" data-pagx-text-part="1">{{
      text("可小刀")
    }}</span></div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div class="layer166 layer302" id="2:451" data-name="标签 - 自提" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="840,136" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                                    <div style="position:absolute;top:0;left:0;width:64px;height:26px;background-color:#F1F6F3;border-radius:8px"></div>
                                                    <div class="div2" id="2:451__clip_mask"></div>
                                                    <div style="position:absolute;width:64px;height:26px;clip-path:url(#clip156)" id="2:451__clip" data-name="__clip">
                                                      <div class="layer20 layer101">
                                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;box-sizing:border-box;width:64px;height:26px;padding:0 10px">
                                                          <div class="layer166 layer303" id="2:452" data-name="文字 - 校内自提" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                            <div class="div1" data-pagx-text="校内自提" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#4E8C6A;font-family:'pagx-font-f2';font-size:11px;line-height:1" data-pagx-text-part="1">{{
      text("校内自提")
    }}</span></div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer304" id="2:453" data-name="商品标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer770">
                                              <div class="div1" data-pagx-text="考研英语真题解析 全新未拆封 附赠手写笔记" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:3px;left:0;color:#1B2A3B;font-family:'pagx-font-f0';font-size:22px;line-height:1" data-pagx-text-part="1">{{
      text("考研英语真题解析 全新未拆封 附赠手写笔记")
    }}</span></div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer305" id="2:454" data-name="价格行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,230" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="baseline" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer102">
                                              <div class="div0">
                                                <div style="position:absolute;display:flex;flex-direction:row;gap:12px;box-sizing:border-box;width:644px;height:40px" id="2:454__layout" data-name="__layout" data-counter-align="baseline">
                                                  <div class="layer166 layer306" id="2:455" data-name="现价" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="¥32" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#F0693B;font-family:'pagx-font-f5';font-size:32px;line-height:1" data-pagx-text-part="1">{{
      text("¥32")
    }}</span></div>
                                                  </div>
                                                  <div class="layer166 layer307" id="2:456" data-name="原价" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="原价 ¥68 · 已省 53%" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#93A6B8;font-family:'pagx-font-f1';font-size:12px;line-height:1" data-pagx-text-part="1">{{
      text("原价 ¥68 · 已省 53%")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer308" id="2:457" data-name="分割线 - 1" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,288" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer103">
                                              <div class="div0">
                                                <div class="bg0 bg10"></div>
                                                <div class="layer163" id="2:457__layout" data-name="__layout"></div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer309" id="2:458" data-name="发布人信息行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,307" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer104">
                                              <div class="div0">
                                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:644px;height:36px" id="2:458__layout" data-name="__layout">
                                                  <div class="layer166 layer310" id="2:459" data-name="发布人" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,307" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                                    <div class="layer20 layer105">
                                                      <div class="div0">
                                                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:10px;box-sizing:border-box;width:163px;height:36px" id="2:459__layout" data-name="__layout">
                                                          <div class="layer166 layer169" id="2:460" data-name="发布人头像" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="720,307" data-cocraft-height-size-type="fixed" data-node-type="4">
                                                            <div class="layer783"></div>
                                                            <div class="div2" id="2:460__clip_mask"></div>
                                                            <div style="position:absolute;clip-path:url(#clip157)" id="2:460__clip" data-name="__clip"></div>
                                                          </div>
                                                          <div class="layer166 layer311" id="2:461" data-name="发布人文字" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="766,307" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="2.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                                            <div class="layer20 layer106">
                                                              <div class="div0">
                                                                <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:2px;box-sizing:border-box;width:117px;height:36px" id="2:461__layout" data-name="__layout">
                                                                  <div class="layer166 layer312" id="2:462" data-name="发布人昵称" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                                    <div class="div1" data-pagx-text="陈同学 · 文学院" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("陈同学 · 文学院")
    }}</span></div>
                                                                  </div>
                                                                  <div class="layer166 layer313" id="2:463" data-name="发布人信誉" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                                    <div class="div1" data-pagx-text="信誉 4.9 · 已成交 12 单" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("信誉 4.9 · 已成交 12 单")
    }}</span></div>
                                                                  </div>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div class="layer166 layer314" id="2:464" data-name="发布时间" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="2 小时前发布 · 东区宿舍" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
      text("2 小时前发布 · 东区宿舍")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer308" id="2:465" data-name="分割线 - 2" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,361" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer103">
                                              <div class="div0">
                                                <div class="bg0 bg10"></div>
                                                <div class="layer163" id="2:465__layout" data-name="__layout"></div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer315" id="2:466" data-name="商品描述" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,380" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer107">
                                              <div class="div0">
                                                <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:8px;box-sizing:border-box;width:644px;height:94px" id="2:466__layout" data-name="__layout">
                                                  <div class="layer166 layer316" id="2:467" data-name="描述标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="layer749 layer771">
                                                      <div class="div1" data-pagx-text="商品描述" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("商品描述")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                  <div class="layer166 layer317" id="2:468" data-name="描述正文" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="layer749 layer772">
                                                      <div class="div1" data-pagx-text="去年备考时买的真题册，只刷过前两套，答案册和手写笔记都在，书页平整没有标记。&#10;" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:3px;left:0;color:#5E7183;font-family:'pagx-font-f1';font-size:13px;line-height:1" data-pagx-text-part="1">{{
      text("去年备考时买的真题册，只刷过前两套，答案册和手写笔记都在，书页平整没有标记。\n")
    }}</span></div>
<br><span style="font-size:13px"><br></span>                                                      <div class="div1" data-pagx-text="原价 68 元，现在 32 元出，可以走宿舍楼下自提，也能在教学楼当面看货。喜欢的话留言就好，当天回复。" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:47px;left:0;color:#5E7183;font-family:'pagx-font-f1';font-size:13px;line-height:1" data-pagx-text-part="1">{{
      text("原价 68 元，现在 32 元出，可以走宿舍楼下自提，也能在教学楼当面看货。喜欢的话留言就好，当天回复。")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer318" id="2:469" data-name="操作按钮行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,492" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer108">
                                              <div class="div0">
                                                <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:12px;box-sizing:border-box;width:644px;height:48px" id="2:469__layout" data-name="__layout">
                                                  <div class="layer166 layer319" id="2:470" data-name="收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="720,492" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                                    <div style="position:absolute;top:0;left:0;width:150px;height:48px;background-color:#FFFFFF;border-radius:24px"></div>
                                                    <div class="div2" id="2:470__clip_mask"></div>
                                                    <div style="position:absolute;width:150px;height:48px;clip-path:url(#clip158)" id="2:470__clip" data-name="__clip">
                                                      <div class="layer20 layer109">
                                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;justify-content:center;align-items:center;gap:8px;box-sizing:border-box;width:150px;height:48px">
                                                          <div class="layer166 layer175" id="2:471" data-name="图标 - 收藏" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="770,508" data-cocraft-height-size-type="fixed" data-node-type="4">
                                                            <div class="layer20 layer28">
                                                              <div class="div0">
                                                                <div class="layer538 layer590" id="2:472" data-name="Vector" data-node-type="6">
                                                                  <svg class="svg21" width="12.6562" height="10.9364" viewBox="-0.7004 -0.7 12.6562 10.9364">
                                                                    <use href="#p159" fill="#2E8BF0"/>
                                                                  </svg>
                                                                </div>
                                                              </div>
                                                            </div>
                                                          </div>
                                                          <div class="layer166 layer178" id="2:473" data-name="文字 - 收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                            <div class="div1" data-pagx-text="收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text27" data-pagx-text-part="1">{{
      text("收藏")
    }}</span></div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <svg class="svg19" width="154" height="52" viewBox="-2 -2 154 52">
                                                      <defs>
                                                        <clipPath id="sclip160">
                                                          <rect width="150" height="48" rx="24"/>
                                                        </clipPath>
                                                      </defs>
                                                      <g clip-path="url(#sclip160)">
                                                        <rect width="150" height="48" rx="24" ry="24" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                      </g>
                                                    </svg>
                                                  </div>
                                                  <div class="layer166 layer320" id="2:474" data-name="联系卖家按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="882,492" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                                    <div style="position:absolute;top:10px;left:0;width:482px;height:48px;filter:blur(11px);background-color:rgba(46,140,240,0.26);border-radius:24px"></div>
                                                    <svg class="div1" width="482" height="48" viewBox="0 0 482 48">
                                                      <rect width="482" height="48" rx="24" ry="24" fill="url(#grad161)"/>
                                                    </svg>
                                                    <div class="div2" id="2:474__clip_mask"></div>
                                                    <div style="position:absolute;width:482px;height:48px;clip-path:url(#clip162)" id="2:474__clip" data-name="__clip">
                                                      <div class="layer20 layer110">
                                                        <div class="flex0 flex5">
                                                          <div class="layer166 layer321" id="2:475" data-name="文字 - 立即联系卖家" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                            <div class="div1" data-pagx-text="立即联系卖家" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text765" data-pagx-text-part="1">{{
      text("立即联系卖家")
    }}</span></div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer322" id="2:476" data-name="留言区卡片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="24.000000" data-page-offset="48,592" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="24.000000" data-stack-vertical-padding="24.000000" data-stack-padding-bottom="24.000000">
                    <div style="position:absolute;top:6px;left:0;width:1344px;height:359px;filter:blur(10px);background-color:rgba(46,107,166,0.06);border-radius:20px"></div>
                    <div style="position:absolute;top:0;left:0;width:1344px;height:359px;background-color:#FFFFFF;border-radius:20px"></div>
                    <div class="div2" id="2:476__clip_mask"></div>
                    <div style="position:absolute;width:1344px;height:359px;clip-path:url(#clip163)" id="2:476__clip" data-name="__clip">
                      <div class="layer20 layer111">
                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;align-items:center;gap:16px;box-sizing:border-box;width:1344px;height:359px;padding:24px">
                          <div class="layer166 layer323" id="2:477" data-name="留言标题行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="72,616" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer112">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:1296px;height:22px" id="2:477__layout" data-name="__layout">
                                  <div class="layer166 layer324" id="2:478" data-name="留言标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="留言 (12)" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#1B2A3B;font-family:'pagx-font-f5';font-size:16px;line-height:1" data-pagx-text-part="1">{{
      text("留言 (12)")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer325" id="2:479" data-name="留言提示" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="友善沟通，交易更顺利" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
      text("友善沟通，交易更顺利")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer326" id="2:480" data-name="留言输入框" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="72,654" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div style="position:absolute;top:0;left:0;width:1296px;height:84px;background-color:#F7FAFD;border-radius:12px"></div>
                            <div class="div2" id="2:480__clip_mask"></div>
                            <div style="position:absolute;width:1296px;height:84px;clip-path:url(#clip164)" id="2:480__clip" data-name="__clip">
                              <div class="layer20 layer113">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:flex-start;box-sizing:border-box;width:1296px;height:84px;padding:14px 16px">
                                  <div class="layer166 layer327" id="2:481" data-name="留言占位文字" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer773">
                                      <textarea class="ardot-input ardot-textarea" v-model="logic.form.message" placeholder="留下你的问题，例如：可以便宜一点吗？可以约在教学楼当面看货吗？"></textarea>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="1300" height="88" viewBox="-2 -2 1300 88">
                              <defs>
                                <clipPath id="sclip165">
                                  <rect width="1296" height="84" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip165)">
                                <rect width="1296" height="84" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                          <div class="layer166 layer328" id="2:482" data-name="提交按钮行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="72,754" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="max" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer114">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:flex-end;align-items:center;box-sizing:border-box;width:1296px;height:40px" id="2:482__layout" data-name="__layout">
                                  <div class="layer166 layer329" id="2:483" data-name="提交留言按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1256,754" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div style="position:absolute;top:8px;left:0;width:112px;height:40px;filter:blur(9px);background-color:rgba(46,140,240,0.24);border-radius:20px"></div>
                                    <svg class="div1" width="112" height="40" viewBox="0 0 112 40">
                                      <rect width="112" height="40" rx="20" ry="20" fill="url(#grad166)"/>
                                    </svg>
                                    <div class="div2" id="2:483__clip_mask"></div>
                                    <div style="position:absolute;width:112px;height:40px;clip-path:url(#clip167)" id="2:483__clip" data-name="__clip">
                                      <div class="layer20 layer115">
                                        <div class="flex0 flex6">
                                          <div class="layer166 layer183" id="2:484" data-name="文字 - 提交留言" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="提交留言" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text29" data-pagx-text-part="1">{{
      text("提交留言")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer330" id="2:485" data-name="分割线" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="72,810" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer116">
                              <div class="div0">
                                <div class="bg0 bg11"></div>
                                <div style="position:absolute;display:flex;flex-direction:row;align-items:flex-start;box-sizing:border-box;width:1296px;height:1px" id="2:485__layout" data-name="__layout"></div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer331" id="2:486" data-name="留言 - 苏同学" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="72,827" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer117">
                              <div class="div0">
                                <div class="layer453" id="2:486__layout" data-name="__layout">
                                  <div class="layer166 layer332" id="2:487" data-name="头像 - 苏同学" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="72,827" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer789"></div>
                                    <div class="div2" id="2:487__clip_mask"></div>
                                    <div style="position:absolute;clip-path:url(#clip169)" id="2:487__clip" data-name="__clip"></div>
                                  </div>
                                  <div class="layer166 layer333" id="2:488" data-name="留言内容 - 苏同学" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="116,827" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer118">
                                      <div class="div0">
                                        <div class="layer454" id="2:488__layout" data-name="__layout">
                                          <div class="layer166 layer334" id="2:489" data-name="姓名行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="116,827" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer119">
                                              <div class="div0">
                                                <div class="layer455" id="2:489__layout" data-name="__layout">
                                                  <div class="layer166 layer184" id="2:490" data-name="昵称 - 苏同学" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="苏同学" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("苏同学")
    }}</span></div>
                                                  </div>
                                                  <div class="layer166 layer335" id="2:491" data-name="时间 - 3 分钟前" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="3 分钟前" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text815" data-pagx-text-part="1">{{
      text("3 分钟前")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer336" id="2:492" data-name="正文 - 苏同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer774">
                                              <div class="div1" data-pagx-text="请问笔记是手写的吗？可以约周三下午在图书馆门口看货吗？" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text102" data-pagx-text-part="1">{{
      text("请问笔记是手写的吗？可以约周三下午在图书馆门口看货吗？")
    }}</span></div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer331" id="2:493" data-name="留言 - 何同学" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="72,885" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer117">
                              <div class="div0">
                                <div class="layer453" id="2:493__layout" data-name="__layout">
                                  <div class="layer166 layer332" id="2:494" data-name="头像 - 何同学" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="72,885" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer789"></div>
                                    <div class="div2" id="2:494__clip_mask"></div>
                                    <div style="position:absolute;clip-path:url(#clip170)" id="2:494__clip" data-name="__clip"></div>
                                  </div>
                                  <div class="layer166 layer333" id="2:495" data-name="留言内容 - 何同学" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="116,885" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer118">
                                      <div class="div0">
                                        <div class="layer454" id="2:495__layout" data-name="__layout">
                                          <div class="layer166 layer334" id="2:496" data-name="姓名行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="116,885" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer119">
                                              <div class="div0">
                                                <div class="layer455" id="2:496__layout" data-name="__layout">
                                                  <div class="layer166 layer184" id="2:497" data-name="昵称 - 何同学" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="何同学" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("何同学")
    }}</span></div>
                                                  </div>
                                                  <div class="layer166 layer335" id="2:498" data-name="时间 - 1 小时前" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="1 小时前" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text815" data-pagx-text-part="1">{{
      text("1 小时前")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer336" id="2:499" data-name="正文 - 何同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer774">
                                              <div class="div1" data-pagx-text="已经私信啦，想确认一下答案册是不是完整的，可以顺丰吗？" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text102" data-pagx-text-part="1">{{
      text("已经私信啦，想确认一下答案册是不是完整的，可以顺丰吗？")
    }}</span></div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="layer166 layer337" id="2:500" data-name="页脚" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,976" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer20 layer120">
              <div class="div0">
                <div class="bg0 bg12"></div>
                <div style="position:absolute;display:flex;flex-direction:row;justify-content:center;align-items:center;box-sizing:border-box;width:1440px;height:48px" id="2:500__layout" data-name="__layout">
                  <div class="layer166 layer338" id="2:501" data-name="版权信息" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                    <div class="div1" data-pagx-text="Copyright 2026 青蓝二手 · 校园闲置交易平台 · 仅供校内同学之间的闲置流转" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("Copyright 2026 青蓝二手 · 校园闲置交易平台 · 仅供校内同学之间的闲置流转")
    }}</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  </div>
</template>
