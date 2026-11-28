<script setup>
import { onMounted, ref } from 'vue'
import { useFavoritesLogic } from './FavoritesLogic.js'

const logic = useFavoritesLogic()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="2:590">
<div class="layer0" id="2:590" data-name="我的收藏页" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
    <div class="layer20 layer21">
      <div class="div0">
        <div class="bg0 bg1"></div>
        <div class="layer160" id="2:590__layout" data-name="__layout">
          <div class="layer166 layer258" id="2:591" data-name="顶部栏" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="48.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="48.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer406 layer408"></div>
            <div class="bg0 bg7"></div>
            <div class="layer10" id="2:591__clip" data-name="__clip">
              <div class="layer20 layer73">
                <div class="layer412">
                  <div class="layer166 layer259" id="2:592" data-name="品牌标识" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,21" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer74">
                      <div class="div0">
                        <div class="layer436" id="2:592__layout" data-name="__layout">
                          <div class="layer166 layer260" id="2:593" data-name="品牌 Logo" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="48,21" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer20 layer75">
                              <div class="div0">
                                <div class="layer11" id="2:594" data-name="Rectangle" data-node-type="10">
                                  <div class="layer11">
                                    <div class="layer501"></div>
                                  </div>
                                </div>
                                <div class="layer538 layer580" id="2:595" data-name="Vector" data-node-type="6">
                                  <div class="layer12">
                                    <svg class="div1" width="10" height="10.3059" viewBox="0 0 10 10.3059">
                                      <use href="#p100" fill="#FFFFFF"/>
                                    </svg>
                                  </div>
                                </div>
                                <div class="layer538 layer581" id="2:596" data-name="Vector" data-node-type="6">
                                  <div class="layer16">
                                    <svg class="svg2" width="6.5205" height="5.7086" viewBox="-0.8603 -0.85 6.5205 5.7086">
                                      <use href="#p101" fill="#FFFFFF"/>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer261" id="2:597" data-name="品牌名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="div1" data-pagx-text="青蓝二手" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text452" data-pagx-text-part="1">{{
      text("青蓝二手")
    }}</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer263" id="2:598" data-name="搜索筛选区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="458.5,16" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer77">
                      <div class="div0">
                        <div class="layer466" id="2:598__layout" data-name="__layout">
                          <div class="layer166 layer263" id="2:599" data-name="搜索框" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="18.000000" data-page-offset="458.5,16" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="6.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer502"></div>
                            <div class="div2" id="2:599__clip_mask"></div>
                            <div style="position:absolute;width:420px;height:44px;clip-path:url(#clip198)" id="2:599__clip" data-name="__clip">
                              <div class="layer20 layer77">
                                <div class="layer735">
                                  <div class="layer166 layer175" id="2:600" data-name="搜索图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="476.5,30" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer541" id="2:601" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg3" width="13.2" height="13.2" viewBox="-1.6 -1.6 13.2 13.2">
                                            <ellipse cx="5" cy="5" rx="5" ry="5" fill="none" stroke="#9AAEBF" stroke-width="1.6"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer542" id="2:602" data-name="Vector" data-node-type="6">
                                          <div class="layer13">
                                            <svg class="svg4" width="4.8193" height="4.8193" viewBox="-0.8097 -0.8097 4.8193 4.8193">
                                              <use href="#p9" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer176" id="2:603" data-name="搜索占位文字" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer750">
                                      <input class="ardot-input" type="text" v-model="logic.form.keyword" placeholder="在收藏里搜索" />
                                    </div>
                                  </div>
                                  <div class="layer166 layer264" id="2:604" data-name="搜索按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="816.5,22" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer503"></div>
                                    <div class="div2" id="2:604__clip_mask"></div>
                                    <div style="position:absolute;width:56px;height:32px;clip-path:url(#clip199)" id="2:604__clip" data-name="__clip">
                                      <div class="layer20 layer78">
                                        <div class="layer413">
                                          <div class="layer166 layer265" id="2:605" data-name="搜索按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="搜索" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text175" data-pagx-text-part="1">{{
      text("搜索")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="424" height="48" viewBox="-2 -2 424 48">
                              <defs>
                                <clipPath id="sclip200">
                                  <rect width="420" height="44" rx="22"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip200)">
                                <rect width="420" height="44" rx="22" ry="22" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer269" id="2:606" data-name="右侧工具栏" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1177,18" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer81">
                      <div class="div0">
                        <div class="layer438" id="2:606__layout" data-name="__layout">
                          <div class="layer166 layer181" id="2:607" data-name="发布闲置按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="18.000000" data-page-offset="1177,18" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="18.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer479"></div>
                            <div class="div2" id="2:607__clip_mask"></div>
                            <div style="position:absolute;width:108px;height:40px;clip-path:url(#clip201)" id="2:607__clip" data-name="__clip">
                              <div class="layer20 layer32">
                                <div class="layer782">
                                  <div class="layer166 layer182" id="2:608" data-name="加号图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1195,31" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer33">
                                      <div class="div0">
                                        <div class="layer538 layer541" id="2:609" data-name="Vector" data-node-type="6">
                                          <div class="layer3">
                                            <svg class="svg7" width="11.8217" height="11.8217" viewBox="-0.9109 -0.9109 11.8217 11.8217">
                                              <use href="#p14" fill="#FFFFFF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer183" id="2:610" data-name="发布按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="发布闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text29" data-pagx-text-part="1">{{
      text("发布闲置")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer169" id="2:611" data-name="用户头像" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1301,20" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer783"></div>
                            <div class="div2" id="2:611__clip_mask"></div>
                            <div style="position:absolute;clip-path:url(#clip202)" id="2:611__clip" data-name="__clip"></div>
                          </div>
                          <div class="layer166 layer184" id="2:612" data-name="用户名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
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
          <div class="layer166 layer270" id="2:613" data-name="内容区" data-cocraft-height-size-type="fill" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="48.000000" data-page-offset="0,76" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="24.000000" data-stack-reverse-z-index="false" data-stack-padding-right="48.000000" data-stack-vertical-padding="40.000000" data-stack-padding-bottom="40.000000">
            <div class="layer20 layer82">
              <div class="div0">
                <div class="bg0 bg8"></div>
                <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:24px;box-sizing:border-box;width:1440px;height:892px;padding:40px 48px" id="2:613__layout" data-name="__layout">
                  <div class="layer166 layer271" id="2:614" data-name="标题区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,116" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer83">
                      <div class="div0">
                        <div class="layer802" id="2:614__layout" data-name="__layout">
                          <div class="layer166 layer369" id="2:615" data-name="标题文字组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,116" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer140">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:6px;box-sizing:border-box;width:214px;height:62px" id="2:615__layout" data-name="__layout">
                                  <div class="layer166 layer273" id="2:616" data-name="页面标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="我的收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text462" data-pagx-text-part="1">{{
      text("我的收藏")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer370" id="2:617" data-name="页面副标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="共 8 件 · 收藏的商品降价时会提醒你" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text466" data-pagx-text-part="1">{{
      text("共 8 件 · 收藏的商品降价时会提醒你")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer371" id="2:618" data-name="排序标签组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1224,130" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer141">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:8px;box-sizing:border-box;width:168px;height:34px" id="2:618__layout" data-name="__layout">
                                  <div class="layer166 layer276" id="2:619" data-name="排序 - 最近收藏" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="1224,130" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer505"></div>
                                    <div class="div2" id="2:619__clip_mask"></div>
                                    <div style="position:absolute;width:80px;height:34px;clip-path:url(#clip203)" id="2:619__clip" data-name="__clip">
                                      <div class="layer20 layer86">
                                        <div class="layer811">
                                          <div class="layer166 layer219" id="2:620" data-name="文字 - 最近收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="最近收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text175" data-pagx-text-part="1">{{
      text("最近收藏")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer276" id="2:621" data-name="排序 - 价格最低" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="1312,130" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer506"></div>
                                    <div class="div2" id="2:621__clip_mask"></div>
                                    <div style="position:absolute;width:80px;height:34px;clip-path:url(#clip204)" id="2:621__clip" data-name="__clip">
                                      <div class="layer20 layer86">
                                        <div class="layer811">
                                          <div class="layer166 layer219" id="2:622" data-name="文字 - 价格最低" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="价格最低" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text120" data-pagx-text-part="1">{{
      text("价格最低")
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
                  <div class="layer166 layer372" id="2:623" data-name="收藏卡片网格" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,202" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="20.000000" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="wrap" data-stack-counter-align-items="min" data-stack-spacing="20.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer142">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:20px;box-sizing:border-box;width:1344px;height:592px" id="2:623__layout" data-name="__layout">
                          <div class="flex9 flex12" id="2:623__wrap_row_0" data-name="__wrap_row_0">
                            <div class="layer166 layer373" id="2:624" data-name="收藏卡片 - 考研英语真题" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="48,202" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:624__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip205)" id="2:624__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:625" data-name="收藏图 - 考研英语真题" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="58,212" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:625__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip206)" id="2:625__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:626" data-name="标题 - 考研英语真题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="考研英语真题解析 全新未拆封" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("考研英语真题解析 全新未拆封")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:627" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="58,448" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:627__layout" data-name="__layout">
                                            <div class="layer166 layer375" id="2:628" data-name="价格 - 32" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥32" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥32")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:629" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="291,448" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:629__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip207)" id="2:629__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:630" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip208">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip208)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="layer166 layer373" id="2:631" data-name="收藏卡片 - iPad Air 5" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="389,202" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:631__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip209)" id="2:631__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:632" data-name="收藏图 - iPad Air 5" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="399,212" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:632__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip210)" id="2:632__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:633" data-name="标题 - iPad Air 5" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="iPad Air 5 64G 深空灰 含笔" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("iPad Air 5 64G 深空灰 含笔")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:634" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="399,448" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:634__layout" data-name="__layout">
                                            <div class="layer166 layer377" id="2:635" data-name="价格 - 2680" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥2680" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥2680")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:636" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="632,448" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:636__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip211)" id="2:636__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:637" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip212">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip212)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="layer166 layer373" id="2:638" data-name="收藏卡片 - 护眼台灯" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="730,202" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:638__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip213)" id="2:638__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:639" data-name="收藏图 - 护眼台灯" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="740,212" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:639__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip214)" id="2:639__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:640" data-name="标题 - 护眼台灯" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="米家护眼台灯 Pro 宿舍必备" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("米家护眼台灯 Pro 宿舍必备")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:641" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="740,448" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:641__layout" data-name="__layout">
                                            <div class="layer166 layer375" id="2:642" data-name="价格 - 65" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥65" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥65")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:643" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="973,448" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:643__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip215)" id="2:643__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:644" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip216">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip216)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="layer166 layer373" id="2:645" data-name="收藏卡片 - 摇粒绒外套" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="1071,202" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:645__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip217)" id="2:645__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:646" data-name="收藏图 - 摇粒绒外套" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="1081,212" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:646__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip218)" id="2:646__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:647" data-name="标题 - 摇粒绒外套" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="优衣库摇粒绒外套 M 码 米白" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("优衣库摇粒绒外套 M 码 米白")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:648" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1081,448" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:648__layout" data-name="__layout">
                                            <div class="layer166 layer375" id="2:649" data-name="价格 - 89" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥89" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥89")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:650" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="1314,448" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:650__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip219)" id="2:650__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:651" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip220">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip220)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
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
                          <div class="flex9 flex12" id="2:623__wrap_row_1" data-name="__wrap_row_1">
                            <div class="layer166 layer373" id="2:652" data-name="收藏卡片 - 羽毛球拍" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="48,508" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:652__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip221)" id="2:652__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:653" data-name="收藏图 - 羽毛球拍" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="58,518" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:653__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip222)" id="2:653__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:654" data-name="标题 - 羽毛球拍" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="迪卡侬羽毛球拍一对 送球三个" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("迪卡侬羽毛球拍一对 送球三个")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:655" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="58,754" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:655__layout" data-name="__layout">
                                            <div class="layer166 layer375" id="2:656" data-name="价格 - 55" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥55" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥55")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:657" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="291,754" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:657__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip223)" id="2:657__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:658" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip224">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip224)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="layer166 layer373" id="2:659" data-name="收藏卡片 - 无线鼠标" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="389,508" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:659__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip225)" id="2:659__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:660" data-name="收藏图 - 无线鼠标" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="399,518" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:660__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip226)" id="2:660__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:661" data-name="标题 - 无线鼠标" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="罗技 M590 静音无线鼠标" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("罗技 M590 静音无线鼠标")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:662" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="399,754" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:662__layout" data-name="__layout">
                                            <div class="layer166 layer375" id="2:663" data-name="价格 - 59" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥59" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥59")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:664" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="632,754" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:664__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip227)" id="2:664__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:665" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip228">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip228)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="layer166 layer373" id="2:666" data-name="收藏卡片 - 桌面收纳架" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="730,508" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:666__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip229)" id="2:666__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:667" data-name="收藏图 - 桌面收纳架" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="740,518" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:667__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip230)" id="2:667__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:668" data-name="标题 - 桌面收纳架" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="桌面双层收纳架 免安装" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("桌面双层收纳架 免安装")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:669" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="740,754" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:669__layout" data-name="__layout">
                                            <div class="layer166 layer375" id="2:670" data-name="价格 - 35" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥35" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥35")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:671" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="973,754" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:671__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip231)" id="2:671__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:672" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip232">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip232)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div class="layer166 layer373" id="2:673" data-name="收藏卡片 - 通勤单车" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="1071,508" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                              <div class="layer833"></div>
                              <div class="layer526"></div>
                              <div class="div2" id="2:673__clip_mask"></div>
                              <div style="position:absolute;width:321px;height:286px;clip-path:url(#clip233)" id="2:673__clip" data-name="__clip">
                                <div class="layer20 layer143">
                                  <div class="layer744">
                                    <div class="layer166 layer279" id="2:674" data-name="收藏图 - 通勤单车" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="1081,518" data-cocraft-height-size-type="fixed" data-node-type="4">
                                      <div class="layer786"></div>
                                      <div class="div2" id="2:674__clip_mask"></div>
                                      <div style="position:absolute;clip-path:url(#clip234)" id="2:674__clip" data-name="__clip"></div>
                                    </div>
                                    <div class="layer166 layer280" id="2:675" data-name="标题 - 通勤单车" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                      <div class="layer749 layer767">
                                        <div class="div1" data-pagx-text="26 寸通勤自行车 带车锁" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("26 寸通勤自行车 带车锁")
    }}</span></div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer374" id="2:676" data-name="价格与操作行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1081,754" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                      <div class="layer20 layer144">
                                        <div class="div0">
                                          <div class="layer808" id="2:676__layout" data-name="__layout">
                                            <div class="layer166 layer378" id="2:677" data-name="价格 - 260" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="div1" data-pagx-text="¥260" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text512" data-pagx-text-part="1">{{
      text("¥260")
    }}</span></div>
                                            </div>
                                            <div class="layer166 layer376" id="2:678" data-name="取消收藏按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="1314,754" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                              <div class="layer527"></div>
                                              <div class="div2" id="2:678__clip_mask"></div>
                                              <div style="position:absolute;width:68px;height:30px;clip-path:url(#clip235)" id="2:678__clip" data-name="__clip">
                                                <div class="layer20 layer145">
                                                  <div class="layer414">
                                                    <div class="layer166 layer303" id="2:679" data-name="文字 - 取消收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                      <div class="div1" data-pagx-text="取消收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1042" data-pagx-text-part="1">{{
      text("取消收藏")
    }}</span></div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                              <svg class="svg19" width="72" height="34" viewBox="-2 -2 72 34">
                                                <defs>
                                                  <clipPath id="sclip236">
                                                    <rect width="68" height="30" rx="15"/>
                                                  </clipPath>
                                                </defs>
                                                <g clip-path="url(#sclip236)">
                                                  <rect width="68" height="30" rx="15" ry="15" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                                </g>
                                              </svg>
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
          <div class="layer166 layer231" id="2:680" data-name="页脚" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,968" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer20 layer59">
              <div class="div0">
                <div class="bg0 bg6"></div>
                <div class="layer800" id="2:680__layout" data-name="__layout">
                  <div class="layer166 layer232" id="2:681" data-name="版权信息" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                    <div class="div1" data-pagx-text="Copyright 2026 青蓝二手 · 校园闲置交易平台 · 仅供校内同学之间的闲置流转" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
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
