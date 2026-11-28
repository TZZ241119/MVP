<script setup>
import { onMounted, ref } from 'vue'
import { useHomeLogic } from './HomeLogic.js'

const logic = useHomeLogic()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="2:1">
<div class="layer0" id="2:1" data-name="校园闲置交易平台 · 主布局" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
    <div class="layer20 layer21">
      <div class="div0">
        <div class="bg0 bg1"></div>
        <div class="layer160" id="2:1__layout" data-name="__layout">
          <div class="layer166 layer167" id="2:2" data-name="顶部导航栏" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="32.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="32.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer406 layer407"></div>
            <div class="bg0 bg2"></div>
            <div style="position:absolute;width:1440px;height:72px" id="2:2__clip" data-name="__clip">
              <div class="layer20 layer22">
                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:1440px;height:72px;padding:0 32px">
                  <div class="layer166 layer168" id="2:3" data-name="品牌标识" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="32,15" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer23">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:10px;box-sizing:border-box;width:150px;height:42px" id="2:3__layout" data-name="__layout">
                          <div class="layer166 layer169" id="2:4" data-name="Logo 图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="32,18" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer20 layer24">
                              <div class="div0">
                                <div style="position:absolute;width:36px;height:36px" id="2:5" data-name="Rectangle" data-node-type="10">
                                  <div style="position:absolute;top:0;left:0;width:36px;height:36px;background-color:#2E8BF0;border-radius:11px"></div>
                                </div>
                                <div class="layer538 layer539" id="2:6" data-name="Vector" data-node-type="6">
                                  <svg style="position:absolute;top:-0.86px;left:-0.86px" width="12.7538" height="13.7158" viewBox="-0.8603 -0.8603 12.7538 13.7158">
                                    <use href="#p6" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                                <div class="layer538 layer540" id="2:7" data-name="Vector" data-node-type="6">
                                  <svg class="svg2" width="7.3205" height="6.3083" viewBox="-0.8603 -0.85 7.3205 6.3083">
                                    <use href="#p7" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer170" id="2:8" data-name="品牌文字" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="78,15" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="2.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer25">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:2px;box-sizing:border-box;width:104px;height:42px" id="2:8__layout" data-name="__layout">
                                  <div class="layer166 layer171" id="2:9" data-name="品牌名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="青蓝二手" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#1B2A3B;font-family:'pagx-font-f0';font-size:18px;line-height:1" data-pagx-text-part="1">{{
      text("青蓝二手")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer172" id="2:10" data-name="品牌副标" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="校园闲置 · 同校交易" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("校园闲置 · 同校交易")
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
                  <div class="layer166 layer173" id="2:11" data-name="搜索区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="445.5,16" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer26">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:12px;box-sizing:border-box;width:448px;height:40px" id="2:11__layout" data-name="__layout">
                          <div class="layer166 layer174" id="2:12" data-name="搜索输入框" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="445.5,16" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:0;left:0;width:360px;height:40px;background-color:#F3F8FD;border-radius:20px"></div>
                            <div class="div2" id="2:12__clip_mask"></div>
                            <div style="position:absolute;width:360px;height:40px;clip-path:url(#clip8)" id="2:12__clip" data-name="__clip">
                              <div class="layer20 layer27">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;gap:8px;box-sizing:border-box;width:360px;height:40px;padding:0 16px">
                                  <div class="layer166 layer175" id="2:13" data-name="搜索图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="461.5,28" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer541" id="2:14" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg3" width="13.2" height="13.2" viewBox="-1.6 -1.6 13.2 13.2">
                                            <ellipse cx="5" cy="5" rx="5" ry="5" fill="none" stroke="#93A6B8" stroke-width="1.6"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer542" id="2:15" data-name="Vector" data-node-type="6">
                                          <svg class="svg4" width="4.8193" height="4.8193" viewBox="-0.8097 -0.8097 4.8193 4.8193">
                                            <use href="#p9" fill="#93A6B8"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer176" id="2:16" data-name="搜索占位文字" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer750">
                                      <input class="ardot-input" type="text" v-model="logic.form.keyword" placeholder="搜索教材、数码、生活好物" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer177" id="2:17" data-name="搜索按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="817.5,16" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:0;left:0;width:76px;height:40px;background-color:#E8F2FE;border-radius:20px"></div>
                            <div class="div2" id="2:17__clip_mask"></div>
                            <div style="position:absolute;width:76px;height:40px;clip-path:url(#clip10)" id="2:17__clip" data-name="__clip">
                              <div class="layer20 layer29">
                                <div class="flex0 flex1">
                                  <div class="layer166 layer178" id="2:18" data-name="搜索按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="搜索" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text27" data-pagx-text-part="1">{{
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
                  </div>
                  <div class="layer166 layer179" id="2:19" data-name="右侧工具栏" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1157,16" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer30">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:16px;box-sizing:border-box;width:251px;height:40px" id="2:19__layout" data-name="__layout">
                          <div class="layer166 layer180" id="2:20" data-name="消息图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1157,26" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer20 layer31">
                              <div class="div0">
                                <div class="layer538 layer543" id="2:21" data-name="Vector" data-node-type="6">
                                  <svg style="position:absolute;top:-0.75px;left:-0.76px" width="13.1776" height="11.709" viewBox="-0.759 -0.75 13.1776 11.709">
                                    <use href="#p11" fill="#5E7183"/>
                                  </svg>
                                </div>
                                <div class="layer538 layer544" id="2:22" data-name="Vector" data-node-type="6">
                                  <svg style="position:absolute;top:-0.82px;left:-0.82px" width="5.2395" height="2.8615" viewBox="-0.8198 -0.8198 5.2395 2.8615">
                                    <use href="#p12" fill="#5E7183"/>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer181" id="2:23" data-name="发布闲置按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="18.000000" data-page-offset="1193,16" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="18.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer479"></div>
                            <div class="div2" id="2:23__clip_mask"></div>
                            <div style="position:absolute;width:108px;height:40px;clip-path:url(#clip13)" id="2:23__clip" data-name="__clip">
                              <div class="layer20 layer32">
                                <div class="layer782">
                                  <div class="layer166 layer182" id="2:24" data-name="加号图标" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1211,29" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer33">
                                      <div class="div0">
                                        <div class="layer538 layer541" id="2:25" data-name="Vector" data-node-type="6">
                                          <div class="layer3">
                                            <svg class="svg7" width="11.8217" height="11.8217" viewBox="-0.9109 -0.9109 11.8217 11.8217">
                                              <use href="#p14" fill="#FFFFFF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer183" id="2:26" data-name="发布按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="发布闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text29" data-pagx-text-part="1">{{
      text("发布闲置")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer169" id="2:27" data-name="用户头像" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1317,18" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer783"></div>
                            <div class="div2" id="2:27__clip_mask"></div>
                            <div style="position:absolute;clip-path:url(#clip16)" id="2:27__clip" data-name="__clip"></div>
                          </div>
                          <div class="layer166 layer184" id="2:28" data-name="用户名" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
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
          <div class="layer166 layer185" id="2:29" data-name="主体区域" data-cocraft-height-size-type="fill" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,72" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer20 layer34">
              <div class="div0">
                <div style="position:absolute;display:flex;flex-direction:row;align-items:center;box-sizing:border-box;width:1440px;height:896px" id="2:29__layout" data-name="__layout">
                  <div class="layer166 layer186" id="2:30" data-name="侧边菜单栏" data-cocraft-height-size-type="fill" data-cocraft-width-size-type="fixed" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="0,72" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="24.000000" data-stack-padding-bottom="24.000000">
                    <div class="layer20 layer35">
                      <div class="div0">
                        <div class="bg0 bg3"></div>
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:6px;box-sizing:border-box;width:232px;height:896px;padding:24px 16px" id="2:30__layout" data-name="__layout">
                          <div class="layer166 layer187" id="2:31" data-name="菜单分组标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer749 layer751">
                              <div class="div1" data-pagx-text="导航菜单" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#93A6B8;font-family:'pagx-font-f2';font-size:11px;line-height:1" data-pagx-text-part="1">{{
      text("导航菜单")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer188" id="2:32" data-name="菜单项 - 首页闲置广场" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="16,118" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:0;left:0;width:200px;height:44px;background-color:#E8F2FE;border-radius:12px"></div>
                            <div class="div2" id="2:32__clip_mask"></div>
                            <div style="position:absolute;width:200px;height:44px;clip-path:url(#clip17)" id="2:32__clip" data-name="__clip">
                              <div class="layer20 layer36">
                                <div class="layer726">
                                  <div class="layer166 layer189" id="2:33" data-name="图标 - 广场" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="28,131" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer37">
                                      <div class="div0">
                                        <div class="layer538 layer545" id="2:34" data-name="Vector" data-node-type="6">
                                          <svg class="svg8" width="13.5021" height="14.2134" viewBox="-0.751 -0.7543 13.5021 14.2134">
                                            <use href="#p18" fill="#2E8BF0"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer190" id="2:35" data-name="文字 - 首页闲置广场" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer752">
                                      <div class="div1" data-pagx-text="首页闲置广场" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#2E8BF0;font-family:'pagx-font-f3';font-size:14px;line-height:1" data-pagx-text-part="1">{{
      text("首页闲置广场")
    }}</span></div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer188" id="2:36" data-name="菜单项 - 发布闲置商品" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="16,168" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer481"></div>
                            <div class="div2" id="2:36__clip_mask"></div>
                            <div style="position:absolute;width:200px;height:44px;clip-path:url(#clip19)" id="2:36__clip" data-name="__clip">
                              <div class="layer20 layer36">
                                <div class="layer726">
                                  <div class="layer166 layer189" id="2:37" data-name="图标 - 发布" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="28,181" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer37">
                                      <div class="div0">
                                        <div class="layer538 layer546" id="2:38" data-name="Rectangle" data-node-type="10">
                                          <svg class="svg9" width="16" height="16" viewBox="-1.5 -1.5 16 16">
                                            <rect width="13" height="13" rx="3.4" ry="3.4" fill="none" stroke="#5E7183" stroke-width="1.5"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer547" id="2:39" data-name="Vector" data-node-type="6">
                                          <svg class="svg10" width="7.5181" height="7.5181" viewBox="-0.759 -0.759 7.5181 7.5181">
                                            <use href="#p20" fill="#5E7183"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer190" id="2:40" data-name="文字 - 发布闲置商品" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer752">
                                      <div class="div1" data-pagx-text="发布闲置商品" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text46" data-pagx-text-part="1">{{
      text("发布闲置商品")
    }}</span></div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer188" id="2:41" data-name="菜单项 - 我的收藏" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="16,218" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer481"></div>
                            <div class="div2" id="2:41__clip_mask"></div>
                            <div style="position:absolute;width:200px;height:44px;clip-path:url(#clip21)" id="2:41__clip" data-name="__clip">
                              <div class="layer20 layer36">
                                <div class="layer726">
                                  <div class="layer166 layer189" id="2:42" data-name="图标 - 收藏" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="28,231" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer37">
                                      <div class="div0">
                                        <div class="layer538 layer548" id="2:43" data-name="Vector" data-node-type="6">
                                          <svg class="svg8" width="14.1217" height="12.1199" viewBox="-0.75 -0.75 14.1217 12.1199">
                                            <use href="#p22" fill="#5E7183"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer191" id="2:44" data-name="文字 - 我的收藏" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer753">
                                      <div class="div1" data-pagx-text="我的收藏" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text46" data-pagx-text-part="1">{{
      text("我的收藏")
    }}</span></div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer192" id="2:45" data-name="收藏数量" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="12" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
      text("12")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer188" id="2:46" data-name="菜单项 - 个人中心" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="12.000000" data-page-offset="16,268" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="12.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer481"></div>
                            <div class="div2" id="2:46__clip_mask"></div>
                            <div style="position:absolute;width:200px;height:44px;clip-path:url(#clip23)" id="2:46__clip" data-name="__clip">
                              <div class="layer20 layer36">
                                <div class="layer726">
                                  <div class="layer166 layer189" id="2:47" data-name="图标 - 个人中心" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="28,281" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer37">
                                      <div class="div0">
                                        <div class="layer538 layer549" id="2:48" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg9" width="8.8" height="8.8" viewBox="-1.5 -1.5 8.8 8.8">
                                            <ellipse cx="2.9" cy="2.9" rx="2.9" ry="2.9" fill="none" stroke="#5E7183" stroke-width="1.5"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer550" id="2:49" data-name="Vector" data-node-type="6">
                                          <svg style="position:absolute;top:-0.75px;left:-0.81px" width="12.4206" height="5.5603" viewBox="-0.8103 -0.75 12.4206 5.5603">
                                            <use href="#p24" fill="#5E7183"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer190" id="2:50" data-name="文字 - 个人中心" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer752">
                                      <div class="div1" data-pagx-text="个人中心" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text46" data-pagx-text-part="1">{{
      text("个人中心")
    }}</span></div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer193" id="2:51" data-name="分割线" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="16,318" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer38">
                              <div class="div0">
                                <div class="bg0 bg4"></div>
                                <div style="position:absolute;display:flex;flex-direction:row;align-items:flex-start;box-sizing:border-box;width:200px;height:1px" id="2:51__layout" data-name="__layout"></div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer194" id="2:52" data-name="校园认证卡片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="16,325" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div style="position:absolute;top:0;left:0;width:200px;height:66px;background-color:#F3F8FD;border-radius:14px"></div>
                            <div class="div2" id="2:52__clip_mask"></div>
                            <div style="position:absolute;width:200px;height:66px;clip-path:url(#clip25)" id="2:52__clip" data-name="__clip">
                              <div class="layer20 layer39">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;align-items:center;gap:6px;box-sizing:border-box;width:200px;height:66px;padding:14px">
                                  <div class="layer166 layer195" id="2:53" data-name="认证标题行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="30,339" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer40">
                                      <div class="div0">
                                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:6px;box-sizing:border-box;width:172px;height:16px" id="2:53__layout" data-name="__layout">
                                          <div class="layer166 layer182" id="2:54" data-name="图标 - 认证" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="30,340" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer33">
                                              <div class="div0">
                                                <div class="layer538 layer551" id="2:55" data-name="Ellipse" data-node-type="9">
                                                  <div style="position:absolute;top:0;left:0;width:11.2px;height:11.2px;background-color:#2E8BF0;border-radius:50%"></div>
                                                </div>
                                                <div class="layer538 layer552" id="2:56" data-name="Vector" data-node-type="6">
                                                  <svg class="svg10" width="6.3181" height="4.8181" viewBox="-0.759 -0.759 6.3181 4.8181">
                                                    <use href="#p26" fill="#FFFFFF"/>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer196" id="2:57" data-name="认证文字" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer754">
                                              <div class="div1" data-pagx-text="校园认证已通过" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#1B2A3B;font-family:'pagx-font-f2';font-size:12px;line-height:1" data-pagx-text-part="1">{{
      text("校园认证已通过")
    }}</span></div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer195" id="2:58" data-name="认证详情" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer755">
                                      <div class="div1" data-pagx-text="计算机学院 · 2024 级" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#7A8CA0;font-family:'pagx-font-f1';font-size:11px;line-height:1" data-pagx-text-part="1">{{
      text("计算机学院 · 2024 级")
    }}</span></div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer197" id="2:160" data-name="弹性占位" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="1.000000" data-page-offset="16,397" data-cocraft-height-size-type="fill" data-node-type="4">
                            <div class="layer20 layer41">
                              <div class="div0">
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer198" id="2:161" data-name="交易小贴士卡片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="16,816" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div style="position:absolute;top:0;left:0;width:200px;height:128px;background-color:#E8F2FE;border-radius:14px"></div>
                            <div class="div2" id="2:161__clip_mask"></div>
                            <div style="position:absolute;width:200px;height:128px;clip-path:url(#clip27)" id="2:161__clip" data-name="__clip">
                              <div class="layer20 layer42">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;align-items:center;gap:8px;box-sizing:border-box;width:200px;height:128px;padding:14px">
                                  <div class="layer166 layer195" id="2:162" data-name="贴士标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer755">
                                      <div class="div1" data-pagx-text="交易小贴士" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#1E6FC4;font-family:'pagx-font-f2';font-size:12px;line-height:1" data-pagx-text-part="1">{{
      text("交易小贴士")
    }}</span></div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer199" id="2:163" data-name="贴士一" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer756">
                                      <div class="div1" data-pagx-text="面交请选择图书馆、宿舍楼下等公开区域" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text80" data-pagx-text-part="1">{{
      text("面交请选择图书馆、宿舍楼下等公开区域")
    }}</span></div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer199" id="2:164" data-name="贴士二" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer756">
                                      <div class="div1" data-pagx-text="当面验货再确认收货，避免售后纠纷" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text80" data-pagx-text-part="1">{{
      text("当面验货再确认收货，避免售后纠纷")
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
                  <div class="layer166 layer200" id="2:59" data-name="主内容区" data-cocraft-height-size-type="fill" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="32.000000" data-page-offset="232,72" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="20.000000" data-stack-reverse-z-index="false" data-stack-padding-right="32.000000" data-stack-vertical-padding="28.000000" data-stack-padding-bottom="28.000000">
                    <div class="layer20 layer43">
                      <div class="div0">
                        <div class="bg0 bg5"></div>
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:20px;box-sizing:border-box;width:1208px;height:896px;padding:28px 32px" id="2:59__layout" data-name="__layout">
                          <div class="layer166 layer201" id="2:62" data-name="页面标题区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="264,100" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer44">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:1144px;height:58px" id="2:62__layout" data-name="__layout">
                                  <div class="layer166 layer202" id="2:63" data-name="标题文字组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="264,100" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer45">
                                      <div class="div0">
                                        <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:6px;box-sizing:border-box;width:234px;height:58px" id="2:63__layout" data-name="__layout">
                                          <div class="layer166 layer203" id="2:64" data-name="页面标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="闲置广场" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text98" data-pagx-text-part="1">{{
      text("闲置广场")
    }}</span></div>
                                          </div>
                                          <div class="layer166 layer204" id="2:65" data-name="页面副标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="同校同学的真实闲置，面对面交易更放心" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text102" data-pagx-text-part="1">{{
      text("同校同学的真实闲置，面对面交易更放心")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer205" id="2:66" data-name="今日新增胶囊" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="14.000000" data-page-offset="1265,113" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div style="position:absolute;top:0;left:0;width:143px;height:32px;background-color:#FFFFFF;border-radius:16px"></div>
                                    <div class="div2" id="2:66__clip_mask"></div>
                                    <div style="position:absolute;width:143px;height:32px;clip-path:url(#clip28)" id="2:66__clip" data-name="__clip">
                                      <div class="layer20 layer46">
                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;gap:6px;box-sizing:border-box;width:143px;height:32px;padding:0 14px">
                                          <div class="layer166 layer206" id="2:67" data-name="状态点" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1279,126" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div style="position:absolute;top:0;left:0;width:6px;height:6px;background-color:#2E8BF0;border-radius:3px"></div>
                                            <div class="div2" id="2:67__clip_mask"></div>
                                            <div style="position:absolute;clip-path:url(#clip29)" id="2:67__clip" data-name="__clip"></div>
                                          </div>
                                          <div class="layer166 layer207" id="2:68" data-name="今日新增文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="今日新增 16 件闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text120" data-pagx-text-part="1">{{
      text("今日新增 16 件闲置")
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
                          <div class="layer166 layer208" id="2:69" data-name="活动横幅" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="28.000000" data-page-offset="264,178" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="20.000000" data-stack-vertical-padding="20.000000" data-stack-padding-bottom="20.000000">
                            <svg class="div1" width="1144" height="132" viewBox="0 0 1144 132">
                              <rect width="1144" height="132" rx="18" ry="18" fill="url(#grad30)"/>
                            </svg>
                            <div class="div2" id="2:69__clip_mask"></div>
                            <div style="position:absolute;width:1144px;height:132px;clip-path:url(#clip31)" id="2:69__clip" data-name="__clip">
                              <div class="layer20 layer47">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:1144px;height:132px;padding:20px 20px 20px 28px">
                                  <div class="layer166 layer209" id="2:70" data-name="横幅文案组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="292,217" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer48">
                                      <div class="div0">
                                        <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:8px;box-sizing:border-box;width:300px;height:54px" id="2:70__layout" data-name="__layout">
                                          <div class="layer166 layer210" id="2:71" data-name="横幅标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="把宿舍闲置，变成下个月的生活费" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#12395F;font-family:'pagx-font-f0';font-size:20px;line-height:1" data-pagx-text-part="1">{{
      text("把宿舍闲置，变成下个月的生活费")
    }}</span></div>
                                          </div>
                                          <div class="layer166 layer211" id="2:72" data-name="横幅副文" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="同校面交 · 当面验货 · 零中介费，平均 3 天成交" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#4A6B85;font-family:'pagx-font-f1';font-size:12px;line-height:1" data-pagx-text-part="1">{{
      text("同校面交 · 当面验货 · 零中介费，平均 3 天成交")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer212" id="2:73" data-name="横幅右侧" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1030,198" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="20.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer49">
                                      <div class="div0">
                                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:20px;box-sizing:border-box;width:358px;height:92px" id="2:73__layout" data-name="__layout">
                                          <div class="layer166 layer213" id="2:74" data-name="横幅主按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="20.000000" data-page-offset="1030,224" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="20.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div style="position:absolute;top:0;left:0;width:118px;height:40px;background-color:#2E8BF0;border-radius:20px"></div>
                                            <div class="div2" id="2:74__clip_mask"></div>
                                            <div style="position:absolute;width:118px;height:40px;clip-path:url(#clip32)" id="2:74__clip" data-name="__clip">
                                              <div class="layer20 layer50">
                                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;justify-content:center;align-items:center;box-sizing:border-box;width:118px;height:40px;padding:0 20px">
                                                  <div class="layer166 layer214" id="2:75" data-name="横幅按钮文字" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="立即发布闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text29" data-pagx-text-part="1">{{
      text("立即发布闲置")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer215" id="2:76" data-name="横幅插画" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1168,198" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div style="position:absolute;top:0;left:0;width:220px;height:92px;background-image:url(assets/img33.png);background-position:center;background-repeat:no-repeat;border-radius:14px;background-size:cover"></div>
                                            <div class="div2" id="2:76__clip_mask"></div>
                                            <div style="position:absolute;clip-path:url(#clip34)" id="2:76__clip" data-name="__clip"></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer216" id="2:77" data-name="筛选栏" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="264,330" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer51">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:1144px;height:32px" id="2:77__layout" data-name="__layout">
                                  <div class="layer166 layer217" id="2:78" data-name="筛选标签组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="264,330" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer52">
                                      <div class="div0">
                                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:8px;box-sizing:border-box;width:344px;height:32px" id="2:78__layout" data-name="__layout">
                                          <div class="layer166 layer218" id="2:79" data-name="标签 - 全部" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="264,330" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div style="position:absolute;top:0;left:0;width:80px;height:32px;background-color:#2E8BF0;border-radius:16px"></div>
                                            <div class="div2" id="2:79__clip_mask"></div>
                                            <div style="position:absolute;width:80px;height:32px;clip-path:url(#clip35)" id="2:79__clip" data-name="__clip">
                                              <div class="layer20 layer53">
                                                <div class="layer810">
                                                  <div class="layer166 layer219" id="2:80" data-name="标签文字 - 全部" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="全部闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text175" data-pagx-text-part="1">{{
      text("全部闲置")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer218" id="2:81" data-name="标签 - 最新发布" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="352,330" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer489"></div>
                                            <div class="div2" id="2:81__clip_mask"></div>
                                            <div style="position:absolute;width:80px;height:32px;clip-path:url(#clip36)" id="2:81__clip" data-name="__clip">
                                              <div class="layer20 layer53">
                                                <div class="layer810">
                                                  <div class="layer166 layer219" id="2:82" data-name="标签文字 - 最新发布" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="最新发布" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text120" data-pagx-text-part="1">{{
      text("最新发布")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer218" id="2:83" data-name="标签 - 价格最低" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="440,330" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer489"></div>
                                            <div class="div2" id="2:83__clip_mask"></div>
                                            <div style="position:absolute;width:80px;height:32px;clip-path:url(#clip37)" id="2:83__clip" data-name="__clip">
                                              <div class="layer20 layer53">
                                                <div class="layer810">
                                                  <div class="layer166 layer219" id="2:84" data-name="标签文字 - 价格最低" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="价格最低" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text120" data-pagx-text-part="1">{{
      text("价格最低")
    }}</span></div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer218" id="2:85" data-name="标签 - 距我最近" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="528,330" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                            <div class="layer489"></div>
                                            <div class="div2" id="2:85__clip_mask"></div>
                                            <div style="position:absolute;width:80px;height:32px;clip-path:url(#clip38)" id="2:85__clip" data-name="__clip">
                                              <div class="layer20 layer53">
                                                <div class="layer810">
                                                  <div class="layer166 layer219" id="2:86" data-name="标签文字 - 距我最近" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                                    <div class="div1" data-pagx-text="距我最近" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text120" data-pagx-text-part="1">{{
      text("距我最近")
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
                                  <div class="layer166 layer220" id="2:87" data-name="结果数量" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="共 128 件闲置好物" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text52" data-pagx-text-part="1">{{
      text("共 128 件闲置好物")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer221" id="2:88" data-name="分类快捷入口" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="264,382" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer54">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;align-items:flex-start;gap:12px;box-sizing:border-box;width:1144px;height:88px" id="2:88__layout" data-name="__layout">
                                  <div class="layer166 layer222" id="2:89" data-name="分类 - 教材书籍" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="264,382" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer817"></div>
                                    <div class="layer490"></div>
                                    <div class="div2" id="2:89__clip_mask"></div>
                                    <div style="position:absolute;width:181px;height:88px;clip-path:url(#clip39)" id="2:89__clip" data-name="__clip">
                                      <div class="layer20 layer55">
                                        <div class="layer837">
                                          <div class="layer166 layer223" id="2:90" data-name="图标 - 教材书籍" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="342.333344,402" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer56">
                                              <div class="div0">
                                                <div class="layer538 layer553" id="2:91" data-name="Vector" data-node-type="6">
                                                  <svg class="svg4" width="16.1193" height="20.4193" viewBox="-0.8097 -0.8097 16.1193 20.4193">
                                                    <use href="#p40" fill="#2E8BF0"/>
                                                  </svg>
                                                </div>
                                                <div class="layer538 layer554" id="2:92" data-name="Vector" data-node-type="6">
                                                  <svg class="svg4" width="8.2193" height="5.0193" viewBox="-0.8097 -0.8097 8.2193 5.0193">
                                                    <use href="#p41" fill="#2E8BF0"/>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer219" id="2:93" data-name="文字 - 教材书籍" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="教材书籍" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text189" data-pagx-text-part="1">{{
      text("教材书籍")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer224" id="2:94" data-name="分类 - 数码电子" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="456.666656,382" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer817"></div>
                                    <div class="layer490"></div>
                                    <div class="div2" id="2:94__clip_mask"></div>
                                    <div style="position:absolute;width:180px;height:88px;clip-path:url(#clip42)" id="2:94__clip" data-name="__clip">
                                      <div class="layer20 layer55">
                                        <div class="layer838">
                                          <div class="layer166 layer223" id="2:95" data-name="图标 - 数码电子" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="535,402" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer56">
                                              <div class="div0">
                                                <div class="layer538 layer555" id="2:96" data-name="Rectangle" data-node-type="10">
                                                  <svg class="svg3" width="20.4" height="14.8" viewBox="-1.6 -1.6 20.4 14.8">
                                                    <rect width="17.2" height="11.6" rx="2.2" ry="2.2" fill="none" stroke="#2E8BF0" stroke-width="1.6"/>
                                                  </svg>
                                                </div>
                                                <div class="layer538 layer556" id="2:97" data-name="Vector" data-node-type="6">
                                                  <svg class="svg4" width="8.4193" height="1.6193" viewBox="-0.8097 -0.8097 8.4193 1.6193">
                                                    <use href="#p43" fill="#2E8BF0"/>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer219" id="2:98" data-name="文字 - 数码电子" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="数码电子" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text189" data-pagx-text-part="1">{{
      text("数码电子")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer222" id="2:99" data-name="分类 - 生活好物" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="649.333374,382" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer817"></div>
                                    <div class="layer490"></div>
                                    <div class="div2" id="2:99__clip_mask"></div>
                                    <div style="position:absolute;width:181px;height:88px;clip-path:url(#clip44)" id="2:99__clip" data-name="__clip">
                                      <div class="layer20 layer55">
                                        <div class="layer837">
                                          <div class="layer166 layer223" id="2:100" data-name="图标 - 生活好物" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="727.666687,402" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer56">
                                              <div class="div0">
                                                <div class="layer538 layer557" id="2:101" data-name="Vector" data-node-type="6">
                                                  <svg style="position:absolute;top:-0.8px;left:-0.8px" width="16.8041" height="18.0033" viewBox="-0.802 -0.8016 16.8041 18.0033">
                                                    <use href="#p45" fill="#2E8BF0"/>
                                                  </svg>
                                                </div>
                                                <div class="layer538 layer558" id="2:102" data-name="Vector" data-node-type="6">
                                                  <svg style="position:absolute;top:-0.7px;left:-0.39px" width="15.9739" height="12.9002" viewBox="-0.3869 -0.7002 15.9739 12.9002">
                                                    <use href="#p46" fill="#2E8BF0"/>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer219" id="2:103" data-name="文字 - 生活好物" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="生活好物" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text189" data-pagx-text-part="1">{{
      text("生活好物")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer222" id="2:104" data-name="分类 - 服饰美妆" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="842,382" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer817"></div>
                                    <div class="layer490"></div>
                                    <div class="div2" id="2:104__clip_mask"></div>
                                    <div style="position:absolute;width:181px;height:88px;clip-path:url(#clip47)" id="2:104__clip" data-name="__clip">
                                      <div class="layer20 layer55">
                                        <div class="layer837">
                                          <div class="layer166 layer223" id="2:105" data-name="图标 - 服饰美妆" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="920.333313,402" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer56">
                                              <div class="div0">
                                                <div class="layer538 layer559" id="2:106" data-name="Vector" data-node-type="6">
                                                  <svg style="position:absolute;top:-0.76px;left:-0.79px" width="14.9993" height="16.7204" viewBox="-0.7931 -0.7614 14.9993 16.7204">
                                                    <use href="#p48" fill="#2E8BF0"/>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer219" id="2:107" data-name="文字 - 服饰美妆" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="服饰美妆" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text189" data-pagx-text-part="1">{{
      text("服饰美妆")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer224" id="2:108" data-name="分类 - 运动器材" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1034.666748,382" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer817"></div>
                                    <div class="layer490"></div>
                                    <div class="div2" id="2:108__clip_mask"></div>
                                    <div style="position:absolute;width:180px;height:88px;clip-path:url(#clip49)" id="2:108__clip" data-name="__clip">
                                      <div class="layer20 layer55">
                                        <div class="layer838">
                                          <div class="layer166 layer223" id="2:109" data-name="图标 - 运动器材" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1113,402" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer56">
                                              <div class="div0">
                                                <div class="layer538 layer560" id="2:110" data-name="Vector" data-node-type="6">
                                                  <svg class="svg7" width="17.4217" height="7.8217" viewBox="-0.9109 -0.9109 17.4217 7.8217">
                                                    <use href="#p50" fill="#2E8BF0"/>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer219" id="2:111" data-name="文字 - 运动器材" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="运动器材" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text189" data-pagx-text-part="1">{{
      text("运动器材")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer222" id="2:112" data-name="分类 - 其他闲置" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="1227.333496,382" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer817"></div>
                                    <div class="layer490"></div>
                                    <div class="div2" id="2:112__clip_mask"></div>
                                    <div style="position:absolute;width:181px;height:88px;clip-path:url(#clip51)" id="2:112__clip" data-name="__clip">
                                      <div class="layer20 layer55">
                                        <div class="layer837">
                                          <div class="layer166 layer223" id="2:113" data-name="图标 - 其他闲置" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1305.666748,402" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer56">
                                              <div class="div0">
                                                <div class="layer538 layer561" id="2:114" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer4">
                                                    <svg class="svg3" width="10.2" height="10.2" viewBox="-1.6 -1.6 10.2 10.2">
                                                      <rect width="7" height="7" rx="2" ry="2" fill="none" stroke="#2E8BF0" stroke-width="1.6"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                                <div class="layer538 layer562" id="2:115" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer4">
                                                    <svg class="svg3" width="10.2" height="10.2" viewBox="-1.6 -1.6 10.2 10.2">
                                                      <rect width="7" height="7" rx="2" ry="2" fill="none" stroke="#2E8BF0" stroke-width="1.6"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                                <div class="layer538 layer563" id="2:116" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer4">
                                                    <svg class="svg3" width="10.2" height="10.2" viewBox="-1.6 -1.6 10.2 10.2">
                                                      <rect width="7" height="7" rx="2" ry="2" fill="none" stroke="#2E8BF0" stroke-width="1.6"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                                <div class="layer538 layer564" id="2:117" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer4">
                                                    <svg class="svg3" width="10.2" height="10.2" viewBox="-1.6 -1.6 10.2 10.2">
                                                      <rect width="7" height="7" rx="2" ry="2" fill="none" stroke="#2E8BF0" stroke-width="1.6"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer219" id="2:118" data-name="文字 - 其他闲置" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="其他闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text189" data-pagx-text-part="1">{{
      text("其他闲置")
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
                          <div class="layer166 layer225" id="2:119" data-name="商品卡片网格" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="264,490" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="16.000000" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="wrap" data-stack-counter-align-items="min" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer57">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:16px;box-sizing:border-box;width:1144px;height:444px" id="2:119__layout" data-name="__layout">
                                  <div class="flex9 flex10" id="2:119__wrap_row_0" data-name="__wrap_row_0">
                                    <div class="layer166 layer226" id="2:120" data-name="商品卡片 - 高等数学教材" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="264,490" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:120__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip52)" id="2:120__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:121" data-name="商品图 - 高等数学教材" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="274,500" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:121__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip54)" id="2:121__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:122" data-name="标题 - 高等数学教材" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="高等数学 同济第七版 教材" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("高等数学 同济第七版 教材")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:123" data-name="价格 - 18" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥18" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥18")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:124" data-name="信息 - 陈同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="9 成新 · 陈同学 · 宿舍自提" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("9 成新 · 陈同学 · 宿舍自提")
    }}</span></div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer226" id="2:125" data-name="商品卡片 - iPad Air 5" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="554,490" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:125__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip55)" id="2:125__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:126" data-name="商品图 - iPad Air 5" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="564,500" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:126__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip56)" id="2:126__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:127" data-name="标题 - iPad Air 5" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="iPad Air 5 64G 深空灰" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("iPad Air 5 64G 深空灰")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:128" data-name="价格 - 2680" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥2680" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥2680")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:129" data-name="信息 - 王同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="95 新 · 王同学 · 图书馆面交" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("95 新 · 王同学 · 图书馆面交")
    }}</span></div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer226" id="2:130" data-name="商品卡片 - 护眼台灯" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="844,490" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:130__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip57)" id="2:130__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:131" data-name="商品图 - 护眼台灯" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="854,500" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:131__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip58)" id="2:131__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:132" data-name="标题 - 护眼台灯" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="米家护眼台灯 Pro" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("米家护眼台灯 Pro")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:133" data-name="价格 - 65" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥65" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥65")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:134" data-name="信息 - 李同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="8 成新 · 李同学 · 宿舍自提" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("8 成新 · 李同学 · 宿舍自提")
    }}</span></div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer226" id="2:135" data-name="商品卡片 - 摇粒绒外套" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="1134,490" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:135__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip59)" id="2:135__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:136" data-name="商品图 - 摇粒绒外套" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="1144,500" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:136__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip60)" id="2:136__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:137" data-name="标题 - 摇粒绒外套" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="优衣库摇粒绒外套 M 码" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("优衣库摇粒绒外套 M 码")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:138" data-name="价格 - 89" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥89" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥89")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:139" data-name="信息 - 周同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="9 成新 · 周同学 · 可快递" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("9 成新 · 周同学 · 可快递")
    }}</span></div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="flex9 flex10" id="2:119__wrap_row_1" data-name="__wrap_row_1">
                                    <div class="layer166 layer226" id="2:140" data-name="商品卡片 - 羽毛球拍" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="264,720" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:140__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip61)" id="2:140__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:141" data-name="商品图 - 羽毛球拍" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="274,730" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:141__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip62)" id="2:141__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:142" data-name="标题 - 羽毛球拍" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="迪卡侬羽毛球拍一对" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("迪卡侬羽毛球拍一对")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:143" data-name="价格 - 55" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥55" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥55")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:144" data-name="信息 - 郑同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="7 成新 · 郑同学 · 体育馆面交" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("7 成新 · 郑同学 · 体育馆面交")
    }}</span></div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer226" id="2:145" data-name="商品卡片 - 无线鼠标" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="554,720" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:145__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip63)" id="2:145__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:146" data-name="商品图 - 无线鼠标" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="564,730" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:146__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip64)" id="2:146__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:147" data-name="标题 - 无线鼠标" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="罗技 M590 静音鼠标" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("罗技 M590 静音鼠标")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:148" data-name="价格 - 59" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥59" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥59")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:149" data-name="信息 - 冯同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="9 成新 · 冯同学 · 可快递" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("9 成新 · 冯同学 · 可快递")
    }}</span></div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer226" id="2:150" data-name="商品卡片 - 桌面收纳架" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="844,720" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:150__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip65)" id="2:150__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:151" data-name="商品图 - 桌面收纳架" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="854,730" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:151__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip66)" id="2:151__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:152" data-name="标题 - 桌面收纳架" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="桌面双层收纳架 免安装" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("桌面双层收纳架 免安装")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:153" data-name="价格 - 35" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥35" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥35")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:154" data-name="信息 - 苏同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="8 成新 · 苏同学 · 宿舍自提" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("8 成新 · 苏同学 · 宿舍自提")
    }}</span></div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div class="layer166 layer226" id="2:155" data-name="商品卡片 - 通勤单车" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="10.000000" data-page-offset="1134,720" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="10.000000" data-stack-vertical-padding="10.000000" data-stack-padding-bottom="10.000000">
                                      <div class="layer818"></div>
                                      <div class="layer491"></div>
                                      <div class="div2" id="2:155__clip_mask"></div>
                                      <div style="position:absolute;width:274px;height:214px;clip-path:url(#clip67)" id="2:155__clip" data-name="__clip">
                                        <div class="layer20 layer58">
                                          <div class="layer730">
                                            <div class="layer166 layer227" id="2:156" data-name="商品图 - 通勤单车" data-cocraft-width-size-type="fill" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-page-offset="1144,730" data-cocraft-height-size-type="fixed" data-node-type="4">
                                              <div class="layer785"></div>
                                              <div class="div2" id="2:156__clip_mask"></div>
                                              <div style="position:absolute;clip-path:url(#clip68)" id="2:156__clip" data-name="__clip"></div>
                                            </div>
                                            <div class="layer166 layer228" id="2:157" data-name="标题 - 通勤单车" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer757">
                                                <div class="div1" data-pagx-text="26 寸通勤自行车 带车锁" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text33" data-pagx-text-part="1">{{
      text("26 寸通勤自行车 带车锁")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer229" id="2:158" data-name="价格 - 260" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer758">
                                                <div class="div1" data-pagx-text="¥260" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text203" data-pagx-text-part="1">{{
      text("¥260")
    }}</span></div>
                                              </div>
                                            </div>
                                            <div class="layer166 layer230" id="2:159" data-name="信息 - 何同学" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                              <div class="layer749 layer759">
                                                <div class="div1" data-pagx-text="8 成新 · 何同学 · 南门自提" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text4" data-pagx-text-part="1">{{
      text("8 成新 · 何同学 · 南门自提")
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
          <div class="layer166 layer231" id="2:60" data-name="页脚" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,968" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
            <div class="layer20 layer59">
              <div class="div0">
                <div class="bg0 bg6"></div>
                <div class="layer800" id="2:60__layout" data-name="__layout">
                  <div class="layer166 layer232" id="2:61" data-name="版权信息" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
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
