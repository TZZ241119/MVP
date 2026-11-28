<script setup>
import { onMounted, ref } from 'vue'
import { useProfileLogic } from './ProfileLogic.js'

const logic = useProfileLogic()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="2:694">
<div class="layer0" id="2:694" data-name="个人中心页" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
    <div class="layer20 layer21">
      <div class="div0">
        <div class="bg0 bg1"></div>
        <div class="layer160" id="2:694__layout" data-name="__layout">
          <div class="layer166 layer258" id="2:695" data-name="顶部栏" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="48.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="48.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer406 layer408"></div>
            <div class="bg0 bg7"></div>
            <div class="layer10" id="2:695__clip" data-name="__clip">
              <div class="layer20 layer73">
                <div class="layer412">
                  <div class="layer166 layer259" id="2:696" data-name="品牌标识" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,21" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer74">
                      <div class="div0">
                        <div class="layer436" id="2:696__layout" data-name="__layout">
                          <div class="layer166 layer260" id="2:697" data-name="品牌 Logo" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="48,21" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer20 layer75">
                              <div class="div0">
                                <div class="layer11" id="2:698" data-name="Rectangle" data-node-type="10">
                                  <div class="layer11">
                                    <div class="layer501"></div>
                                  </div>
                                </div>
                                <div class="layer538 layer580" id="2:699" data-name="Vector" data-node-type="6">
                                  <div class="layer12">
                                    <svg class="div1" width="10" height="10.3059" viewBox="0 0 10 10.3059">
                                      <use href="#p100" fill="#FFFFFF"/>
                                    </svg>
                                  </div>
                                </div>
                                <div class="layer538 layer581" id="2:700" data-name="Vector" data-node-type="6">
                                  <div class="layer16">
                                    <svg class="svg2" width="6.5205" height="5.7086" viewBox="-0.8603 -0.85 6.5205 5.7086">
                                      <use href="#p101" fill="#FFFFFF"/>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer261" id="2:701" data-name="品牌名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="div1" data-pagx-text="青蓝二手" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text452" data-pagx-text-part="1">{{
      text("青蓝二手")
    }}</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer263" id="2:702" data-name="搜索区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="458.5,16" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer77">
                      <div class="div0">
                        <div class="layer466" id="2:702__layout" data-name="__layout">
                          <div class="layer166 layer263" id="2:703" data-name="搜索框" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="18.000000" data-page-offset="458.5,16" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="6.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer502"></div>
                            <div class="div2" id="2:703__clip_mask"></div>
                            <div style="position:absolute;width:420px;height:44px;clip-path:url(#clip237)" id="2:703__clip" data-name="__clip">
                              <div class="layer20 layer77">
                                <div class="layer735">
                                  <div class="layer166 layer175" id="2:704" data-name="搜索图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="476.5,30" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer541" id="2:705" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg3" width="13.2" height="13.2" viewBox="-1.6 -1.6 13.2 13.2">
                                            <ellipse cx="5" cy="5" rx="5" ry="5" fill="none" stroke="#9AAEBF" stroke-width="1.6"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer542" id="2:706" data-name="Vector" data-node-type="6">
                                          <div class="layer13">
                                            <svg class="svg4" width="4.8193" height="4.8193" viewBox="-0.8097 -0.8097 4.8193 4.8193">
                                              <use href="#p9" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer176" id="2:707" data-name="搜索占位文字" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer750">
                                      <input class="ardot-input" type="text" v-model="logic.form.keyword" placeholder="搜索我的闲置或收藏" />
                                    </div>
                                  </div>
                                  <div class="layer166 layer264" id="2:708" data-name="搜索按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="816.5,22" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer503"></div>
                                    <div class="div2" id="2:708__clip_mask"></div>
                                    <div style="position:absolute;width:56px;height:32px;clip-path:url(#clip238)" id="2:708__clip" data-name="__clip">
                                      <div class="layer20 layer78">
                                        <div class="layer413">
                                          <div class="layer166 layer265" id="2:709" data-name="搜索按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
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
                                <clipPath id="sclip239">
                                  <rect width="420" height="44" rx="22"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip239)">
                                <rect width="420" height="44" rx="22" ry="22" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer269" id="2:710" data-name="右侧工具栏" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1177,18" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer81">
                      <div class="div0">
                        <div class="layer438" id="2:710__layout" data-name="__layout">
                          <div class="layer166 layer181" id="2:711" data-name="发布闲置按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="18.000000" data-page-offset="1177,18" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="18.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer479"></div>
                            <div class="div2" id="2:711__clip_mask"></div>
                            <div style="position:absolute;width:108px;height:40px;clip-path:url(#clip240)" id="2:711__clip" data-name="__clip">
                              <div class="layer20 layer32">
                                <div class="layer782">
                                  <div class="layer166 layer182" id="2:712" data-name="加号图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1195,31" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer33">
                                      <div class="div0">
                                        <div class="layer538 layer541" id="2:713" data-name="Vector" data-node-type="6">
                                          <div class="layer3">
                                            <svg class="svg7" width="11.8217" height="11.8217" viewBox="-0.9109 -0.9109 11.8217 11.8217">
                                              <use href="#p14" fill="#FFFFFF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer183" id="2:714" data-name="发布按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="发布闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text29" data-pagx-text-part="1">{{
      text("发布闲置")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer169" id="2:715" data-name="用户头像" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1301,20" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer783"></div>
                            <div class="div2" id="2:715__clip_mask"></div>
                            <div style="position:absolute;clip-path:url(#clip241)" id="2:715__clip" data-name="__clip"></div>
                          </div>
                          <div class="layer166 layer184" id="2:716" data-name="用户名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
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
          <div class="layer166 layer270" id="2:717" data-name="内容区" data-cocraft-height-size-type="fill" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="48.000000" data-page-offset="0,76" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="20.000000" data-stack-reverse-z-index="false" data-stack-padding-right="48.000000" data-stack-vertical-padding="32.000000" data-stack-padding-bottom="32.000000">
            <div class="layer20 layer82">
              <div class="div0">
                <div class="bg0 bg8"></div>
                <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:20px;box-sizing:border-box;width:1440px;height:892px;padding:32px 48px" id="2:717__layout" data-name="__layout">
                  <div class="layer166 layer379" id="2:718" data-name="个人资料卡" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="28.000000" data-page-offset="48,108" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="24.000000" data-stack-reverse-z-index="false" data-stack-padding-right="28.000000" data-stack-vertical-padding="28.000000" data-stack-padding-bottom="28.000000">
                    <div style="position:absolute;top:6px;left:0;width:1344px;height:138px;filter:blur(10px);background-color:rgba(46,107,166,0.06);border-radius:22px"></div>
                    <div style="position:absolute;top:0;left:0;width:1344px;height:138px;background-color:#FFFFFF;border-radius:22px"></div>
                    <div class="div2" id="2:718__clip_mask"></div>
                    <div style="position:absolute;width:1344px;height:138px;clip-path:url(#clip242)" id="2:718__clip" data-name="__clip">
                      <div class="layer20 layer146">
                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;gap:24px;box-sizing:border-box;width:1344px;height:138px;padding:28px">
                          <div class="layer166 layer380" id="2:719" data-name="资料头像" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="76,137" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div style="position:absolute;top:0;left:0;width:80px;height:80px;background-image:url(assets/img243.png);background-position:center;background-repeat:no-repeat;border-radius:40px;background-size:cover"></div>
                            <div class="div2" id="2:719__clip_mask"></div>
                            <div style="position:absolute;clip-path:url(#clip244)" id="2:719__clip" data-name="__clip"></div>
                          </div>
                          <div class="layer166 layer381" id="2:720" data-name="资料文字" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="180,136" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer147">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:8px;box-sizing:border-box;width:1068px;height:82px" id="2:720__layout" data-name="__layout">
                                  <div class="layer166 layer382" id="2:721" data-name="昵称行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="180,136" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer148">
                                      <div class="div0">
                                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:10px;box-sizing:border-box;width:151px;height:28px" id="2:721__layout" data-name="__layout">
                                          <div class="layer166 layer383" id="2:722" data-name="昵称" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="林同学" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#1B2A3B;font-family:'pagx-font-f0';font-size:20px;line-height:1" data-pagx-text-part="1">{{
      text("林同学")
    }}</span></div>
                                          </div>
                                          <div class="layer166 layer384" id="2:723" data-name="认证标签" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="250,138" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="5.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div style="position:absolute;top:0;left:0;width:81px;height:24px;background-color:#E8F2FE;border-radius:12px"></div>
                                            <div class="div2" id="2:723__clip_mask"></div>
                                            <div style="position:absolute;width:81px;height:24px;clip-path:url(#clip245)" id="2:723__clip" data-name="__clip">
                                              <div class="layer20 layer149">
                                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;gap:5px;box-sizing:border-box;width:81px;height:24px;padding:0 10px">
                                                  <div class="layer166 layer268" id="2:724" data-name="图标 - 认证" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="260,144" data-cocraft-height-size-type="fixed" data-node-type="4">
                                                    <div class="layer20 layer80">
                                                      <div class="div0">
                                                        <div class="layer538 layer596" id="2:725" data-name="Ellipse" data-node-type="9">
                                                          <div style="position:absolute;top:0;left:0;width:10px;height:10px;background-color:#2E8BF0;border-radius:50%"></div>
                                                        </div>
                                                        <div class="layer538 layer597" id="2:726" data-name="Vector" data-node-type="6">
                                                          <svg style="position:absolute;top:-0.71px;left:-0.71px" width="5.7169" height="4.4169" viewBox="-0.7084 -0.7084 5.7169 4.4169">
                                                            <use href="#p246" fill="#FFFFFF"/>
                                                          </svg>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div class="layer166 layer303" id="2:727" data-name="文字 - 校园认证" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="校园认证" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text597" data-pagx-text-part="1">{{
      text("校园认证")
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
                                  <div class="layer166 layer385" id="2:728" data-name="个人简介" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer779">
                                      <div class="div1" data-pagx-text="计算机学院 · 2024 级　喜欢淘二手书和桌搭好物，闲置优先校内面交。" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text466" data-pagx-text-part="1">{{
      text("计算机学院 · 2024 级　喜欢淘二手书和桌搭好物，闲置优先校内面交。")
    }}</span></div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer386" id="2:729" data-name="数据概览" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer780">
                                      <div class="div1" data-pagx-text="发布 8 · 收藏 8 · 成交 12 · 信誉 4.9" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#5E7183;font-family:'pagx-font-f1';font-size:12px;line-height:1" data-pagx-text-part="1">{{
      text("发布 8 · 收藏 8 · 成交 12 · 信誉 4.9")
    }}</span></div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer387" id="2:730" data-name="编辑资料按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="20.000000" data-page-offset="1272,157" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="20.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:0;left:0;width:92px;height:40px;background-color:#FFFFFF;border-radius:20px"></div>
                            <div class="div2" id="2:730__clip_mask"></div>
                            <div style="position:absolute;width:92px;height:40px;clip-path:url(#clip247)" id="2:730__clip" data-name="__clip">
                              <div class="layer20 layer150">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;justify-content:center;align-items:center;box-sizing:border-box;width:92px;height:40px;padding:0 20px">
                                  <div class="layer166 layer183" id="2:731" data-name="文字 - 编辑资料" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="编辑资料" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#455A6E;font-family:'pagx-font-f2';font-size:13px;line-height:1" data-pagx-text-part="1">{{
      text("编辑资料")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="96" height="44" viewBox="-2 -2 96 44">
                              <defs>
                                <clipPath id="sclip248">
                                  <rect width="92" height="40" rx="20"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip248)">
                                <rect width="92" height="40" rx="20" ry="20" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer283" id="2:732" data-name="标签页行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,266" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer89">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:1344px;height:44px" id="2:732__layout" data-name="__layout">
                          <div class="layer166 layer388" id="2:733" data-name="标签切换器" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="4.000000" data-page-offset="48,266" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="4.000000" data-stack-vertical-padding="4.000000" data-stack-padding-bottom="4.000000">
                            <div style="position:absolute;top:0;left:0;width:196px;height:44px;background-color:#EAF1F9;border-radius:14px"></div>
                            <div class="div2" id="2:733__clip_mask"></div>
                            <div style="position:absolute;width:196px;height:44px;clip-path:url(#clip249)" id="2:733__clip" data-name="__clip">
                              <div class="layer20 layer151">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:flex-start;gap:4px;box-sizing:border-box;width:196px;height:44px;padding:4px">
                                  <div class="layer166 layer389" id="2:734" data-name="标签 - 我的发布" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="20.000000" data-page-offset="52,270" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="20.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div style="position:absolute;top:2px;left:0;width:92px;height:36px;filter:blur(4px);background-color:rgba(46,107,166,0.1);border-radius:11px"></div>
                                    <div style="position:absolute;top:0;left:0;width:92px;height:36px;background-color:#FFFFFF;border-radius:11px"></div>
                                    <div class="div2" id="2:734__clip_mask"></div>
                                    <div style="position:absolute;width:92px;height:36px;clip-path:url(#clip250)" id="2:734__clip" data-name="__clip">
                                      <div class="layer20 layer152">
                                        <div class="layer416">
                                          <div class="layer166 layer183" id="2:735" data-name="文字 - 我的发布" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="我的发布" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("我的发布")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer389" id="2:736" data-name="标签 - 我的收藏" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="20.000000" data-page-offset="148,270" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="20.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="div2" id="2:736__clip_mask"></div>
                                    <div style="position:absolute;width:92px;height:36px;clip-path:url(#clip251)" id="2:736__clip" data-name="__clip">
                                      <div class="layer20 layer152">
                                        <div class="layer416">
                                          <div class="layer166 layer183" id="2:737" data-name="文字 - 我的收藏" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="我的收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text373" data-pagx-text-part="1">{{
      text("我的收藏")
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
                          <div class="layer166 layer390" id="2:738" data-name="在售数量" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="div1" data-pagx-text="当前 8 件在售 · 2 件已下架" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
      text("当前 8 件在售 · 2 件已下架")
    }}</span></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer391" id="2:739" data-name="商品管理列表" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="48,330" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer153">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:12px;box-sizing:border-box;width:1344px;height:516px" id="2:739__layout" data-name="__layout">
                          <div class="layer166 layer392" id="2:740" data-name="管理卡 - 考研英语真题" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="48,330" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div class="layer836"></div>
                            <div class="layer534"></div>
                            <div class="div2" id="2:740__clip_mask"></div>
                            <div style="position:absolute;width:1344px;height:120px;clip-path:url(#clip252)" id="2:740__clip" data-name="__clip">
                              <div class="layer20 layer154">
                                <div class="layer748">
                                  <div class="layer166 layer393" id="2:741" data-name="商品图 - 考研英语真题" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="62,344" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer791"></div>
                                    <div class="div2" id="2:741__clip_mask"></div>
                                    <div style="position:absolute;clip-path:url(#clip254)" id="2:741__clip" data-name="__clip"></div>
                                  </div>
                                  <div class="layer166 layer394" id="2:742" data-name="商品信息" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,365" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer155">
                                      <div class="div0">
                                        <div class="layer473" id="2:742__layout" data-name="__layout">
                                          <div class="layer166 layer395" id="2:743" data-name="标题 - 考研英语真题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer781">
                                              <div class="div1" data-pagx-text="考研英语真题解析 全新未拆封" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("考研英语真题解析 全新未拆封")
    }}</span></div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer396" id="2:744" data-name="价格与状态行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,393" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer156">
                                              <div class="div0">
                                                <div class="layer474" id="2:744__layout" data-name="__layout">
                                                  <div class="layer166 layer397" id="2:745" data-name="价格 - 32" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="¥32" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1125" data-pagx-text-part="1">{{
      text("¥32")
    }}</span></div>
                                                  </div>
                                                  <div class="layer166 layer398" id="2:746" data-name="信息 - 考研英语真题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="9 成新 · 浏览 126 · 收藏 8 · 2 小时前发布" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("9 成新 · 浏览 126 · 收藏 8 · 2 小时前发布")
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
                                  <div class="layer166 layer399" id="2:747" data-name="操作按钮组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1182,374" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer157">
                                      <div class="div0">
                                        <div class="layer475" id="2:747__layout" data-name="__layout">
                                          <div class="layer166 layer400" id="2:748" data-name="按钮 - 查看详情" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1182,374" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer535"></div>
                                            <div class="div2" id="2:748__clip_mask"></div>
                                            <div style="position:absolute;width:76px;height:32px;clip-path:url(#clip255)" id="2:748__clip" data-name="__clip">
                                              <div class="layer20 layer158">
                                                <div class="layer417">
                                                  <div class="layer166 layer219" id="2:749" data-name="文字 - 查看详情" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="查看详情" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1147" data-pagx-text-part="1">{{
      text("查看详情")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="80" height="36" viewBox="-2 -2 80 36">
                                              <defs>
                                                <clipPath id="sclip256">
                                                  <rect width="76" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip256)">
                                                <rect width="76" height="32" rx="16" ry="16" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                              </g>
                                            </svg>
                                          </div>
                                          <div class="layer166 layer401" id="2:750" data-name="按钮 - 下架" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1266,374" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer536"></div>
                                            <div class="div2" id="2:750__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip257)" id="2:750__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:751" data-name="文字 - 下架" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="下架" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1151" data-pagx-text-part="1">{{
      text("下架")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer401" id="2:752" data-name="按钮 - 删除" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1326,374" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer537"></div>
                                            <div class="div2" id="2:752__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip258)" id="2:752__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:753" data-name="文字 - 删除" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="删除" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1153" data-pagx-text-part="1">{{
      text("删除")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="56" height="36" viewBox="-2 -2 56 36">
                                              <defs>
                                                <clipPath id="sclip259">
                                                  <rect width="52" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip259)">
                                                <rect width="52" height="32" rx="16" ry="16" fill="none" stroke="#F2D6D1" stroke-width="2"/>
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
                          <div class="layer166 layer392" id="2:754" data-name="管理卡 - iPad Air 5" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="48,462" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div class="layer836"></div>
                            <div class="layer534"></div>
                            <div class="div2" id="2:754__clip_mask"></div>
                            <div style="position:absolute;width:1344px;height:120px;clip-path:url(#clip260)" id="2:754__clip" data-name="__clip">
                              <div class="layer20 layer154">
                                <div class="layer748">
                                  <div class="layer166 layer393" id="2:755" data-name="商品图 - iPad Air 5" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="62,476" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer791"></div>
                                    <div class="div2" id="2:755__clip_mask"></div>
                                    <div style="position:absolute;clip-path:url(#clip261)" id="2:755__clip" data-name="__clip"></div>
                                  </div>
                                  <div class="layer166 layer394" id="2:756" data-name="商品信息" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,497" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer155">
                                      <div class="div0">
                                        <div class="layer473" id="2:756__layout" data-name="__layout">
                                          <div class="layer166 layer395" id="2:757" data-name="标题 - iPad Air 5" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer781">
                                              <div class="div1" data-pagx-text="iPad Air 5 64G 深空灰 含笔" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("iPad Air 5 64G 深空灰 含笔")
    }}</span></div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer396" id="2:758" data-name="价格与状态行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,525" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer156">
                                              <div class="div0">
                                                <div class="layer474" id="2:758__layout" data-name="__layout">
                                                  <div class="layer166 layer402" id="2:759" data-name="价格 - 2680" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="¥2680" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1125" data-pagx-text-part="1">{{
      text("¥2680")
    }}</span></div>
                                                  </div>
                                                  <div class="layer166 layer403" id="2:760" data-name="信息 - iPad Air 5" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="95 新 · 浏览 203 · 收藏 12 · 1 小时前发布" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("95 新 · 浏览 203 · 收藏 12 · 1 小时前发布")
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
                                  <div class="layer166 layer399" id="2:761" data-name="操作按钮组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1182,506" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer157">
                                      <div class="div0">
                                        <div class="layer475" id="2:761__layout" data-name="__layout">
                                          <div class="layer166 layer400" id="2:762" data-name="按钮 - 查看详情" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1182,506" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer535"></div>
                                            <div class="div2" id="2:762__clip_mask"></div>
                                            <div style="position:absolute;width:76px;height:32px;clip-path:url(#clip262)" id="2:762__clip" data-name="__clip">
                                              <div class="layer20 layer158">
                                                <div class="layer417">
                                                  <div class="layer166 layer219" id="2:763" data-name="文字 - 查看详情" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="查看详情" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1147" data-pagx-text-part="1">{{
      text("查看详情")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="80" height="36" viewBox="-2 -2 80 36">
                                              <defs>
                                                <clipPath id="sclip263">
                                                  <rect width="76" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip263)">
                                                <rect width="76" height="32" rx="16" ry="16" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                              </g>
                                            </svg>
                                          </div>
                                          <div class="layer166 layer401" id="2:764" data-name="按钮 - 下架" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1266,506" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer536"></div>
                                            <div class="div2" id="2:764__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip264)" id="2:764__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:765" data-name="文字 - 下架" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="下架" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1151" data-pagx-text-part="1">{{
      text("下架")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer401" id="2:766" data-name="按钮 - 删除" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1326,506" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer537"></div>
                                            <div class="div2" id="2:766__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip265)" id="2:766__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:767" data-name="文字 - 删除" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="删除" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1153" data-pagx-text-part="1">{{
      text("删除")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="56" height="36" viewBox="-2 -2 56 36">
                                              <defs>
                                                <clipPath id="sclip266">
                                                  <rect width="52" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip266)">
                                                <rect width="52" height="32" rx="16" ry="16" fill="none" stroke="#F2D6D1" stroke-width="2"/>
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
                          <div class="layer166 layer392" id="2:768" data-name="管理卡 - 护眼台灯" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="48,594" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div class="layer836"></div>
                            <div class="layer534"></div>
                            <div class="div2" id="2:768__clip_mask"></div>
                            <div style="position:absolute;width:1344px;height:120px;clip-path:url(#clip267)" id="2:768__clip" data-name="__clip">
                              <div class="layer20 layer154">
                                <div class="layer748">
                                  <div class="layer166 layer393" id="2:769" data-name="商品图 - 护眼台灯" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="62,608" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer791"></div>
                                    <div class="div2" id="2:769__clip_mask"></div>
                                    <div style="position:absolute;clip-path:url(#clip268)" id="2:769__clip" data-name="__clip"></div>
                                  </div>
                                  <div class="layer166 layer394" id="2:770" data-name="商品信息" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,629" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer155">
                                      <div class="div0">
                                        <div class="layer473" id="2:770__layout" data-name="__layout">
                                          <div class="layer166 layer395" id="2:771" data-name="标题 - 护眼台灯" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer781">
                                              <div class="div1" data-pagx-text="米家护眼台灯 Pro 宿舍必备" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("米家护眼台灯 Pro 宿舍必备")
    }}</span></div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer396" id="2:772" data-name="价格与状态行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,657" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer156">
                                              <div class="div0">
                                                <div class="layer474" id="2:772__layout" data-name="__layout">
                                                  <div class="layer166 layer397" id="2:773" data-name="价格 - 65" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="¥65" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1125" data-pagx-text-part="1">{{
      text("¥65")
    }}</span></div>
                                                  </div>
                                                  <div class="layer166 layer404" id="2:774" data-name="信息 - 护眼台灯" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="8 成新 · 浏览 88 · 收藏 5 · 3 小时前发布" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("8 成新 · 浏览 88 · 收藏 5 · 3 小时前发布")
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
                                  <div class="layer166 layer399" id="2:775" data-name="操作按钮组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1182,638" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer157">
                                      <div class="div0">
                                        <div class="layer475" id="2:775__layout" data-name="__layout">
                                          <div class="layer166 layer400" id="2:776" data-name="按钮 - 查看详情" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1182,638" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer535"></div>
                                            <div class="div2" id="2:776__clip_mask"></div>
                                            <div style="position:absolute;width:76px;height:32px;clip-path:url(#clip269)" id="2:776__clip" data-name="__clip">
                                              <div class="layer20 layer158">
                                                <div class="layer417">
                                                  <div class="layer166 layer219" id="2:777" data-name="文字 - 查看详情" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="查看详情" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1147" data-pagx-text-part="1">{{
      text("查看详情")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="80" height="36" viewBox="-2 -2 80 36">
                                              <defs>
                                                <clipPath id="sclip270">
                                                  <rect width="76" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip270)">
                                                <rect width="76" height="32" rx="16" ry="16" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                              </g>
                                            </svg>
                                          </div>
                                          <div class="layer166 layer401" id="2:778" data-name="按钮 - 下架" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1266,638" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer536"></div>
                                            <div class="div2" id="2:778__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip271)" id="2:778__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:779" data-name="文字 - 下架" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="下架" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1151" data-pagx-text-part="1">{{
      text("下架")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer401" id="2:780" data-name="按钮 - 删除" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1326,638" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer537"></div>
                                            <div class="div2" id="2:780__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip272)" id="2:780__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:781" data-name="文字 - 删除" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="删除" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1153" data-pagx-text-part="1">{{
      text("删除")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="56" height="36" viewBox="-2 -2 56 36">
                                              <defs>
                                                <clipPath id="sclip273">
                                                  <rect width="52" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip273)">
                                                <rect width="52" height="32" rx="16" ry="16" fill="none" stroke="#F2D6D1" stroke-width="2"/>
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
                          <div class="layer166 layer392" id="2:782" data-name="管理卡 - 桌面收纳架" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="48,726" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div class="layer836"></div>
                            <div class="layer534"></div>
                            <div class="div2" id="2:782__clip_mask"></div>
                            <div style="position:absolute;width:1344px;height:120px;clip-path:url(#clip274)" id="2:782__clip" data-name="__clip">
                              <div class="layer20 layer154">
                                <div class="layer748">
                                  <div class="layer166 layer393" id="2:783" data-name="商品图 - 桌面收纳架" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="62,740" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer791"></div>
                                    <div class="div2" id="2:783__clip_mask"></div>
                                    <div style="position:absolute;clip-path:url(#clip275)" id="2:783__clip" data-name="__clip"></div>
                                  </div>
                                  <div class="layer166 layer394" id="2:784" data-name="商品信息" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,761" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer155">
                                      <div class="div0">
                                        <div class="layer473" id="2:784__layout" data-name="__layout">
                                          <div class="layer166 layer395" id="2:785" data-name="标题 - 桌面收纳架" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer781">
                                              <div class="div1" data-pagx-text="桌面双层收纳架 免安装" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text498" data-pagx-text-part="1">{{
      text("桌面双层收纳架 免安装")
    }}</span></div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer396" id="2:786" data-name="价格与状态行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="198,789" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer20 layer156">
                                              <div class="div0">
                                                <div class="layer474" id="2:786__layout" data-name="__layout">
                                                  <div class="layer166 layer397" id="2:787" data-name="价格 - 35" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="¥35" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1125" data-pagx-text-part="1">{{
      text("¥35")
    }}</span></div>
                                                  </div>
                                                  <div class="layer166 layer405" id="2:788" data-name="信息 - 桌面收纳架" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="8 成新 · 浏览 42 · 收藏 3 · 昨天发布" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("8 成新 · 浏览 42 · 收藏 3 · 昨天发布")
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
                                  <div class="layer166 layer399" id="2:789" data-name="操作按钮组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1182,770" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer157">
                                      <div class="div0">
                                        <div class="layer475" id="2:789__layout" data-name="__layout">
                                          <div class="layer166 layer400" id="2:790" data-name="按钮 - 查看详情" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1182,770" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer535"></div>
                                            <div class="div2" id="2:790__clip_mask"></div>
                                            <div style="position:absolute;width:76px;height:32px;clip-path:url(#clip276)" id="2:790__clip" data-name="__clip">
                                              <div class="layer20 layer158">
                                                <div class="layer417">
                                                  <div class="layer166 layer219" id="2:791" data-name="文字 - 查看详情" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="查看详情" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1147" data-pagx-text-part="1">{{
      text("查看详情")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="80" height="36" viewBox="-2 -2 80 36">
                                              <defs>
                                                <clipPath id="sclip277">
                                                  <rect width="76" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip277)">
                                                <rect width="76" height="32" rx="16" ry="16" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                                              </g>
                                            </svg>
                                          </div>
                                          <div class="layer166 layer401" id="2:792" data-name="按钮 - 下架" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1266,770" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer536"></div>
                                            <div class="div2" id="2:792__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip278)" id="2:792__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:793" data-name="文字 - 下架" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="下架" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1151" data-pagx-text-part="1">{{
      text("下架")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer401" id="2:794" data-name="按钮 - 删除" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1326,770" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer537"></div>
                                            <div class="div2" id="2:794__clip_mask"></div>
                                            <div style="position:absolute;width:52px;height:32px;clip-path:url(#clip279)" id="2:794__clip" data-name="__clip">
                                              <div class="layer20 layer159">
                                                <div class="layer418">
                                                  <div class="layer166 layer265" id="2:795" data-name="文字 - 删除" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="删除" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text1153" data-pagx-text-part="1">{{
      text("删除")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                            <svg class="svg19" width="56" height="36" viewBox="-2 -2 56 36">
                                              <defs>
                                                <clipPath id="sclip280">
                                                  <rect width="52" height="32" rx="16"/>
                                                </clipPath>
                                              </defs>
                                              <g clip-path="url(#sclip280)">
                                                <rect width="52" height="32" rx="16" ry="16" fill="none" stroke="#F2D6D1" stroke-width="2"/>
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
          <div class="layer166 layer231" id="2:796" data-name="页脚" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,968" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer20 layer59">
              <div class="div0">
                <div class="bg0 bg6"></div>
                <div class="layer800" id="2:796__layout" data-name="__layout">
                  <div class="layer166 layer232" id="2:797" data-name="版权信息" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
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
