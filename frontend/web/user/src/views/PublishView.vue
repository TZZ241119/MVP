<script setup>
import { onMounted, ref } from 'vue'
import { usePublishLogic } from './PublishLogic.js'

const logic = usePublishLogic()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="2:503">
<div class="layer0" id="2:503" data-name="发布闲置页" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
    <div class="layer20 layer21">
      <div class="div0">
        <div class="bg0 bg1"></div>
        <div class="layer801" id="2:503__layout" data-name="__layout">
          <div style="position:absolute;top:-160px;left:-120px;width:440px;height:440px;filter:blur(40px)" id="2:504" data-name="氛围光晕 左上" data-cocraft-width-size-type="fixed" data-stack-positioning="absolute" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="-120,-160" data-cocraft-height-size-type="fixed" data-node-type="4">
            <div style="position:absolute;top:0;left:0;width:440px;height:440px;background-color:#DDEBFF;border-radius:220px"></div>
            <div class="div2" id="2:504__clip_mask"></div>
            <div style="position:absolute;clip-path:url(#clip171)" id="2:504__clip" data-name="__clip"></div>
          </div>
          <div style="position:absolute;top:660px;left:1120px;width:440px;height:440px;filter:blur(45px)" id="2:505" data-name="氛围光晕 右下" data-cocraft-width-size-type="fixed" data-stack-positioning="absolute" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1120,660" data-cocraft-height-size-type="fixed" data-node-type="4">
            <div style="position:absolute;top:0;left:0;width:440px;height:440px;background-color:#E4F1FF;border-radius:220px"></div>
            <div class="div2" id="2:505__clip_mask"></div>
            <div style="position:absolute;clip-path:url(#clip172)" id="2:505__clip" data-name="__clip"></div>
          </div>
          <div class="layer166 layer339" id="2:506" data-name="发布表单卡片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="40.000000" data-page-offset="340,115" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="22.000000" data-stack-reverse-z-index="false" data-stack-padding-right="40.000000" data-stack-vertical-padding="40.000000" data-stack-padding-bottom="40.000000">
            <div style="position:absolute;top:18px;left:0;width:760px;height:794px;filter:blur(24px);background-color:rgba(23,74,125,0.1);border-radius:28px"></div>
            <div style="position:absolute;top:6px;left:0;width:760px;height:794px;filter:blur(9px);background-color:rgba(23,74,125,0.05);border-radius:28px"></div>
            <div style="position:absolute;top:0;left:0;width:760px;height:794px;background-color:#FFFFFF;border-radius:28px"></div>
            <div class="div2" id="2:506__clip_mask"></div>
            <div style="position:absolute;width:760px;height:794px;clip-path:url(#clip173)" id="2:506__clip" data-name="__clip">
              <div class="layer20 layer121">
                <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;align-items:center;gap:22px;box-sizing:border-box;width:760px;height:794px;padding:40px">
                  <div class="layer166 layer340" id="2:507" data-name="卡片头部" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,155" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="14.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer122">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:14px;box-sizing:border-box;width:680px;height:54px" id="2:507__layout" data-name="__layout">
                          <div class="layer166 layer341" id="2:508" data-name="品牌 Logo" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="380,160" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer20 layer123">
                              <div class="div0">
                                <div style="position:absolute;width:44px;height:44px" id="2:509" data-name="Rectangle" data-node-type="10">
                                  <div style="position:absolute;top:0;left:0;width:44px;height:44px;background-color:#2E8BF0;border-radius:14px"></div>
                                </div>
                                <div class="layer538 layer591" id="2:510" data-name="Vector" data-node-type="6">
                                  <svg class="div1" width="13" height="13.5048" viewBox="0 0 13 13.5048">
                                    <use href="#p174" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                                <div class="layer538 layer592" id="2:511" data-name="Vector" data-node-type="6">
                                  <svg style="position:absolute;top:-1.05px;left:-1.06px" width="8.3253" height="7.3105" viewBox="-1.0627 -1.05 8.3253 7.3105">
                                    <use href="#p175" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer342" id="2:512" data-name="标题文字组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="438,155" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer124">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:4px;box-sizing:border-box;width:276px;height:54px" id="2:512__layout" data-name="__layout">
                                  <div class="layer166 layer203" id="2:513" data-name="页面标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="发布闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text98" data-pagx-text-part="1">{{
      text("发布闲置")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer242" id="2:514" data-name="页面副标题" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="填好基础信息就能上架，同校同学即可看到你的闲置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#7A8CA0;font-family:'pagx-font-f1';font-size:12px;line-height:1" data-pagx-text-part="1">{{
      text("填好基础信息就能上架，同校同学即可看到你的闲置")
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
                  <div class="layer166 layer343" id="2:515" data-name="分割线 - 头部" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,231" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer125">
                      <div class="div0">
                        <div class="bg0 bg13"></div>
                        <div class="layer165" id="2:515__layout" data-name="__layout"></div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer344" id="2:516" data-name="表单项 - 商品名称" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,254" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer126">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:8px;box-sizing:border-box;width:680px;height:72px" id="2:516__layout" data-name="__layout">
                          <div class="layer166 layer345" id="2:517" data-name="标签行 - 商品名称" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,254" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer127">
                              <div class="div0">
                                <div class="layer459" id="2:517__layout" data-name="__layout">
                                  <div class="layer166 layer219" id="2:518" data-name="标签文字 - 商品名称" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="商品名称" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("商品名称")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer346" id="2:519" data-name="必填标记 - 商品名称" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="*" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text897" data-pagx-text-part="1">{{
      text("*")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer347" id="2:520" data-name="输入框 - 商品名称" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="380,278" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:0;left:0;width:680px;height:48px;background-color:#F7FAFD;border-radius:12px"></div>
                            <div class="div2" id="2:520__clip_mask"></div>
                            <div style="position:absolute;width:680px;height:48px;clip-path:url(#clip176)" id="2:520__clip" data-name="__clip">
                              <div class="layer20 layer128">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;gap:10px;box-sizing:border-box;width:680px;height:48px;padding:0 16px">
                                  <div class="layer166 layer175" id="2:521" data-name="图标 - 商品" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="396,294" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer593" id="2:522" data-name="Vector" data-node-type="6">
                                          <svg class="svg21" width="11.8037" height="11.8026" viewBox="-0.7019 -0.7013 11.8037 11.8026">
                                            <use href="#p177" fill="#9AAEBF"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer594" id="2:523" data-name="Vector" data-node-type="6">
                                          <svg style="position:absolute;top:-0.62px;left:-0.33px" width="11.0637" height="8.2163" viewBox="-0.3319 -0.6163 11.0637 8.2163">
                                            <use href="#p178" fill="#9AAEBF"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer348" id="2:524" data-name="占位文字 - 商品名称" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer775">
                                      <input class="ardot-input" type="text" v-model="logic.form.title" placeholder="例如：考研英语真题解析 全新未拆封" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="684" height="52" viewBox="-2 -2 684 52">
                              <defs>
                                <clipPath id="sclip179">
                                  <rect width="680" height="48" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip179)">
                                <rect width="680" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer344" id="2:525" data-name="价格与分类行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,348" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer126">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;align-items:flex-start;gap:16px;box-sizing:border-box;width:680px;height:72px" id="2:525__layout" data-name="__layout">
                          <div class="layer166 layer349" id="2:526" data-name="表单项 - 商品价格" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,348" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer129">
                              <div class="div0">
                                <div class="layer461" id="2:526__layout" data-name="__layout">
                                  <div class="layer166 layer345" id="2:527" data-name="标签行 - 商品价格" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,348" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer127">
                                      <div class="div0">
                                        <div class="layer459" id="2:527__layout" data-name="__layout">
                                          <div class="layer166 layer219" id="2:528" data-name="标签文字 - 商品价格" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="商品价格" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("商品价格")
    }}</span></div>
                                          </div>
                                          <div class="layer166 layer346" id="2:529" data-name="必填标记 - 商品价格" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="*" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text897" data-pagx-text-part="1">{{
      text("*")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer350" id="2:530" data-name="输入框 - 商品价格" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="380,372" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer522"></div>
                                    <div class="div2" id="2:530__clip_mask"></div>
                                    <div style="position:absolute;width:332px;height:48px;clip-path:url(#clip180)" id="2:530__clip" data-name="__clip">
                                      <div class="layer20 layer130">
                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;gap:6px;box-sizing:border-box;width:332px;height:48px;padding:0 16px">
                                          <div class="layer166 layer351" id="2:531" data-name="货币符号" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="¥" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:0;color:#455A6E;font-family:'pagx-font-f3';font-size:14px;line-height:1" data-pagx-text-part="1">{{
      text("¥")
    }}</span></div>
                                          </div>
                                          <div class="layer166 layer352" id="2:532" data-name="占位文字 - 商品价格" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer776">
                                              <input class="ardot-input" type="number" min="0" step="0.01" v-model="logic.form.price" placeholder="0.00" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <svg class="svg19" width="336" height="52" viewBox="-2 -2 336 52">
                                      <defs>
                                        <clipPath id="sclip181">
                                          <rect width="332" height="48" rx="12"/>
                                        </clipPath>
                                      </defs>
                                      <g clip-path="url(#sclip181)">
                                        <rect width="332" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                                      </g>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer349" id="2:533" data-name="表单项 - 商品分类" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="728,348" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer129">
                              <div class="div0">
                                <div class="layer461" id="2:533__layout" data-name="__layout">
                                  <div class="layer166 layer345" id="2:534" data-name="标签行 - 商品分类" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="728,348" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer127">
                                      <div class="div0">
                                        <div class="layer459" id="2:534__layout" data-name="__layout">
                                          <div class="layer166 layer219" id="2:535" data-name="标签文字 - 商品分类" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="商品分类" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("商品分类")
    }}</span></div>
                                          </div>
                                          <div class="layer166 layer346" id="2:536" data-name="必填标记 - 商品分类" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="*" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text897" data-pagx-text-part="1">{{
      text("*")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer350" id="2:537" data-name="下拉框 - 商品分类" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="728,372" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="14.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer522"></div>
                                    <div class="div2" id="2:537__clip_mask"></div>
                                    <div style="position:absolute;width:332px;height:48px;clip-path:url(#clip182)" id="2:537__clip" data-name="__clip">
                                      <div class="layer20 layer130">
                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:center;gap:8px;box-sizing:border-box;width:332px;height:48px;padding:0 14px 0 16px">
                                          <div class="layer166 layer175" id="2:538" data-name="图标 - 分类" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="744,388" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer28">
                                              <div class="div0">
                                                <div class="layer538 layer582" id="2:539" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer14">
                                                    <svg class="svg17" width="7.4" height="7.4" viewBox="-1.4 -1.4 7.4 7.4">
                                                      <rect width="4.6" height="4.6" rx="1.4" ry="1.4" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                                <div class="layer538 layer583" id="2:540" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer14">
                                                    <svg class="svg17" width="7.4" height="7.4" viewBox="-1.4 -1.4 7.4 7.4">
                                                      <rect width="4.6" height="4.6" rx="1.4" ry="1.4" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                                <div class="layer538 layer584" id="2:541" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer14">
                                                    <svg class="svg17" width="7.4" height="7.4" viewBox="-1.4 -1.4 7.4 7.4">
                                                      <rect width="4.6" height="4.6" rx="1.4" ry="1.4" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                                <div class="layer538 layer585" id="2:542" data-name="Rectangle" data-node-type="10">
                                                  <div class="layer14">
                                                    <svg class="svg17" width="7.4" height="7.4" viewBox="-1.4 -1.4 7.4 7.4">
                                                      <rect width="4.6" height="4.6" rx="1.4" ry="1.4" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer353" id="2:543" data-name="占位文字 - 商品分类" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="layer749 layer777">
                                              <select class="ardot-input" v-model="logic.form.categoryId"><option value="">请选择分类</option><option v-for="category in logic.categories" :key="category.id" :value="category.id">{{ category.name }}</option></select>
                                            </div>
                                          </div>
                                          <div class="layer166 layer268" id="2:544" data-name="图标 - 展开箭头" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1034,390" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer80">
                                              <div class="div0">
                                                <div class="layer538 layer586" id="2:545" data-name="Vector" data-node-type="6">
                                                  <div class="layer15">
                                                    <svg class="svg10" width="7.5181" height="4.5181" viewBox="-0.759 -0.759 7.5181 4.5181">
                                                      <use href="#p106" fill="#93A6B8"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <svg class="svg19" width="336" height="52" viewBox="-2 -2 336 52">
                                      <defs>
                                        <clipPath id="sclip183">
                                          <rect width="332" height="48" rx="12"/>
                                        </clipPath>
                                      </defs>
                                      <g clip-path="url(#sclip183)">
                                        <rect width="332" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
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
                  <div class="layer166 layer354" id="2:546" data-name="表单项 - 商品描述" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,442" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer131">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:flex-start;gap:8px;box-sizing:border-box;width:680px;height:144px" id="2:546__layout" data-name="__layout">
                          <div class="layer166 layer355" id="2:547" data-name="标签行 - 商品描述" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,442" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer132">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;align-items:center;gap:4px;box-sizing:border-box;width:82px;height:16px" id="2:547__layout" data-name="__layout">
                                  <div class="layer166 layer356" id="2:548" data-name="标签文字 - 商品描述" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="商品详情描述" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("商品详情描述")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer346" id="2:549" data-name="必填标记 - 商品描述" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="*" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text897" data-pagx-text-part="1">{{
      text("*")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer357" id="2:550" data-name="输入区 - 商品描述" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="380,466" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="14.000000" data-stack-padding-bottom="14.000000">
                            <div style="position:absolute;top:0;left:0;width:680px;height:120px;background-color:#F7FAFD;border-radius:12px"></div>
                            <div class="div2" id="2:550__clip_mask"></div>
                            <div style="position:absolute;width:680px;height:120px;clip-path:url(#clip184)" id="2:550__clip" data-name="__clip">
                              <div class="layer20 layer133">
                                <div style="position:relative;top:0;left:0;display:flex;flex-direction:row;align-items:flex-start;box-sizing:border-box;width:680px;height:120px;padding:14px 16px">
                                  <div class="layer166 layer358" id="2:551" data-name="占位文字 - 商品描述" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer778">
                                      <div class="div1" data-pagx-text="写清楚成色、入手时间、有无配件，以及自提地点。&#10;" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:3px;left:0;color:#9AAEBF;font-family:'pagx-font-f1';font-size:13px;line-height:1" data-pagx-text-part="1">{{
      text("写清楚成色、入手时间、有无配件，以及自提地点。\n")
    }}</span></div>
<br>                                      <textarea class="ardot-input ardot-textarea" v-model="logic.form.description" placeholder="例如：去年 9 月购入，9 成新，答案册和笔记都在，东区宿舍楼下自提。"></textarea>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="684" height="124" viewBox="-2 -2 684 124">
                              <defs>
                                <clipPath id="sclip185">
                                  <rect width="680" height="120" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip185)">
                                <rect width="680" height="120" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer359" id="2:552" data-name="表单项 - 商品图片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,608" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer134">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:10px;box-sizing:border-box;width:680px;height:130px" id="2:552__layout" data-name="__layout">
                          <div class="layer166 layer360" id="2:553" data-name="标签行 - 商品图片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,608" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="space-between" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer135">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:space-between;align-items:center;box-sizing:border-box;width:680px;height:16px" id="2:553__layout" data-name="__layout">
                                  <div class="layer166 layer345" id="2:554" data-name="标签 - 商品图片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="hug" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,608" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="4.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer20 layer127">
                                      <div class="div0">
                                        <div class="layer459" id="2:554__layout" data-name="__layout">
                                          <div class="layer166 layer219" id="2:555" data-name="标签文字 - 商品图片" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="商品图片" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("商品图片")
    }}</span></div>
                                          </div>
                                          <div class="layer166 layer346" id="2:556" data-name="必填标记 - 商品图片" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="*" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text897" data-pagx-text-part="1">{{
      text("*")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer361" id="2:557" data-name="上传提示" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="最多 5 张，第一张作为封面，建议正方形构图" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text815" data-pagx-text-part="1">{{
      text("最多 5 张，第一张作为封面，建议正方形构图")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer362" id="2:558" data-name="上传框组" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,634" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer136">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;align-items:flex-start;gap:12px;box-sizing:border-box;width:680px;height:104px" id="2:558__layout" data-name="__layout">
                                  <div class="layer166 layer363" id="2:559" data-name="上传框 - 1" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,634" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer524"></div>
                                    <div class="div2" id="2:559__clip_mask"></div>
                                    <div style="position:absolute;width:219px;height:104px;clip-path:url(#clip186)" id="2:559__clip" data-name="__clip">
                                      <div class="layer20 layer137">
                                        <div class="layer840">
                                          <div class="layer166 layer180" id="2:560" data-name="图标 - 加号" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="479.333344,665" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer31">
                                              <div class="div0">
                                                <div class="layer538 layer595" id="2:561" data-name="Vector" data-node-type="6">
                                                  <svg class="svg4" width="13.2193" height="13.2193" viewBox="-0.8097 -0.8097 13.2193 13.2193">
                                                    <use href="#p187" fill="#9AAEBF"/>
                                                  </svg>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer303" id="2:562" data-name="文字 - 上传" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="上传图片" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text985" data-pagx-text-part="1">{{
      text("上传图片")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <svg class="svg19" width="222.6667" height="108" viewBox="-2 -2 222.6667 108">
                                      <defs>
                                        <clipPath id="sclip188">
                                          <rect width="218.6667" height="104" rx="12"/>
                                        </clipPath>
                                      </defs>
                                      <g clip-path="url(#sclip188)">
                                        <rect width="218.6667" height="104" rx="12" ry="12" fill="none" stroke="#DBE8F5" stroke-width="2"/>
                                      </g>
                                    </svg>
                                  </div>
                                  <div class="layer166 layer364" id="2:563" data-name="上传框 - 2" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="610.666626,634" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer524"></div>
                                    <div class="div2" id="2:563__clip_mask"></div>
                                    <div style="position:absolute;width:218px;height:104px;clip-path:url(#clip189)" id="2:563__clip" data-name="__clip">
                                      <div class="layer20 layer137">
                                        <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:6px;box-sizing:border-box;width:218px;height:104px">
                                          <div class="layer166 layer180" id="2:564" data-name="图标 - 加号" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="710,665" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer31">
                                              <div class="div0">
                                                <div class="layer538 layer595" id="2:565" data-name="Vector" data-node-type="6">
                                                  <div class="layer19">
                                                    <svg class="svg4" width="13.2193" height="13.2193" viewBox="-0.8097 -0.8097 13.2193 13.2193">
                                                      <use href="#p190" fill="#9AAEBF"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer303" id="2:566" data-name="文字 - 上传" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="上传图片" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text985" data-pagx-text-part="1">{{
      text("上传图片")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <svg class="svg19" width="222.6667" height="108" viewBox="-2 -2 222.6667 108">
                                      <defs>
                                        <clipPath id="sclip191">
                                          <rect width="218.6667" height="104" rx="12"/>
                                        </clipPath>
                                      </defs>
                                      <g clip-path="url(#sclip191)">
                                        <rect width="218.6667" height="104" rx="12" ry="12" fill="none" stroke="#DBE8F5" stroke-width="2"/>
                                      </g>
                                    </svg>
                                  </div>
                                  <div class="layer166 layer363" id="2:567" data-name="上传框 - 3" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="841.333374,634" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                                    <div class="layer524"></div>
                                    <div class="div2" id="2:567__clip_mask"></div>
                                    <div style="position:absolute;width:219px;height:104px;clip-path:url(#clip192)" id="2:567__clip" data-name="__clip">
                                      <div class="layer20 layer137">
                                        <div class="layer840">
                                          <div class="layer166 layer180" id="2:568" data-name="图标 - 加号" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="940.666687,665" data-cocraft-height-size-type="fixed" data-node-type="4">
                                            <div class="layer20 layer31">
                                              <div class="div0">
                                                <div class="layer538 layer595" id="2:569" data-name="Vector" data-node-type="6">
                                                  <div class="layer19">
                                                    <svg class="svg4" width="13.2193" height="13.2193" viewBox="-0.8097 -0.8097 13.2193 13.2193">
                                                      <use href="#p190" fill="#9AAEBF"/>
                                                    </svg>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                          <div class="layer166 layer303" id="2:570" data-name="文字 - 上传" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                            <div class="div1" data-pagx-text="上传图片" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text985" data-pagx-text-part="1">{{
      text("上传图片")
    }}</span></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <svg class="svg19" width="222.6667" height="108" viewBox="-2 -2 222.6667 108">
                                      <defs>
                                        <clipPath id="sclip193">
                                          <rect width="218.6667" height="104" rx="12"/>
                                        </clipPath>
                                      </defs>
                                      <g clip-path="url(#sclip193)">
                                        <rect width="218.6667" height="104" rx="12" ry="12" fill="none" stroke="#DBE8F5" stroke-width="2"/>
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
                  <div class="layer166 layer343" id="2:571" data-name="分割线 - 底部" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,760" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer125">
                      <div class="div0">
                        <div class="bg0 bg13"></div>
                        <div class="layer165" id="2:571__layout" data-name="__layout"></div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer347" id="2:572" data-name="按钮行" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="380,783" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="max" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer128">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:row;justify-content:flex-end;align-items:center;gap:12px;box-sizing:border-box;width:680px;height:48px" id="2:572__layout" data-name="__layout">
                          <div class="layer166 layer365" id="2:573" data-name="重置按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="748,783" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:0;left:0;width:120px;height:48px;background-color:#FFFFFF;border-radius:24px"></div>
                            <div class="div2" id="2:573__clip_mask"></div>
                            <div style="position:absolute;width:120px;height:48px;clip-path:url(#clip194)" id="2:573__clip" data-name="__clip">
                              <div class="layer20 layer138">
                                <div class="flex0 flex7">
                                  <div class="layer166 layer366" id="2:574" data-name="文字 - 重置" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="重 置" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:0;color:#5E7183;font-family:'pagx-font-f2';font-size:13px;line-height:1" data-pagx-text-part="1">{{
      text("重 置")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="124" height="52" viewBox="-2 -2 124 52">
                              <defs>
                                <clipPath id="sclip195">
                                  <rect width="120" height="48" rx="24"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip195)">
                                <rect width="120" height="48" rx="24" ry="24" fill="none" stroke="#D6E6F5" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                          <div class="layer166 layer367" id="2:575" data-name="提交发布按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="880,783" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:10px;left:0;width:180px;height:48px;filter:blur(12px);background-color:rgba(46,140,240,0.28);border-radius:24px"></div>
                            <svg class="div1" width="180" height="48" viewBox="0 0 180 48">
                              <rect width="180" height="48" rx="24" ry="24" fill="url(#grad196)"/>
                            </svg>
                            <div class="div2" id="2:575__clip_mask"></div>
                            <div style="position:absolute;width:180px;height:48px;clip-path:url(#clip197)" id="2:575__clip" data-name="__clip">
                              <div class="layer20 layer139">
                                <div class="flex0 flex8">
                                  <div class="layer166 layer368" id="2:576" data-name="文字 - 提交发布" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="提交发布" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text765" data-pagx-text-part="1">{{
      text("提交发布")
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
                  <div class="layer166 layer360" id="2:577" data-name="必填说明" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                    <div class="layer848 layer855">
                      <div class="div1" data-pagx-text="* 为必填项，提交前会逐项校验；发布后可在个人中心随时修改或下架" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:342.4px;color:#A9B8C6;font-family:'pagx-font-f1';font-size:11px;line-height:1" data-pagx-text-part="1">{{
      text("* 为必填项，提交前会逐项校验；发布后可在个人中心随时修改或下架")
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
</template>
