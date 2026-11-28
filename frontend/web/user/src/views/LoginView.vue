<script setup>
import { onMounted, ref } from 'vue'
import { useLoginLogic } from './LoginLogic.js'

const logic = useLoginLogic()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="2:165">
<div class="layer0" id="2:165" data-name="登录页 · 居中卡片布局" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
    <div class="layer20 layer21">
      <div class="div0">
        <div class="bg0 bg1"></div>
        <div class="layer801" id="2:165__layout" data-name="__layout">
          <div style="position:absolute;top:-160px;left:-140px;width:460px;height:460px;filter:blur(40px)" id="2:166" data-name="氛围光晕 左上" data-cocraft-width-size-type="fixed" data-stack-positioning="absolute" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="-140,-160" data-cocraft-height-size-type="fixed" data-node-type="4">
            <div class="layer492"></div>
            <div class="div2" id="2:166__clip_mask"></div>
            <div style="position:absolute;clip-path:url(#clip69)" id="2:166__clip" data-name="__clip"></div>
          </div>
          <div style="position:absolute;top:640px;left:1080px;width:480px;height:480px;filter:blur(45px)" id="2:167" data-name="氛围光晕 右下" data-cocraft-width-size-type="fixed" data-stack-positioning="absolute" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1080,640" data-cocraft-height-size-type="fixed" data-node-type="4">
            <div style="position:absolute;top:0;left:0;width:480px;height:480px;background-color:#E4F1FF;border-radius:240px"></div>
            <div class="div2" id="2:167__clip_mask"></div>
            <div style="position:absolute;clip-path:url(#clip70)" id="2:167__clip" data-name="__clip"></div>
          </div>
          <div class="layer166 layer233" id="2:168" data-name="登录卡片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="40.000000" data-page-offset="500,236" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="28.000000" data-stack-reverse-z-index="false" data-stack-padding-right="40.000000" data-stack-vertical-padding="40.000000" data-stack-padding-bottom="40.000000">
            <div style="position:absolute;top:18px;left:0;width:440px;height:552px;filter:blur(24px);background-color:rgba(23,74,125,0.1);border-radius:28px"></div>
            <div style="position:absolute;top:6px;left:0;width:440px;height:552px;filter:blur(9px);background-color:rgba(23,74,125,0.06);border-radius:28px"></div>
            <div style="position:absolute;top:0;left:0;width:440px;height:552px;background-color:#FFFFFF;border-radius:28px"></div>
            <div class="div2" id="2:168__clip_mask"></div>
            <div style="position:absolute;width:440px;height:552px;clip-path:url(#clip71)" id="2:168__clip" data-name="__clip">
              <div class="layer20 layer60">
                <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;align-items:center;gap:28px;box-sizing:border-box;width:440px;height:552px;padding:40px">
                  <div class="layer166 layer234" id="2:169" data-name="卡片头部" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="540,276" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer61">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:12px;box-sizing:border-box;width:360px;height:130px" id="2:169__layout" data-name="__layout">
                          <div class="layer166 layer235" id="2:170" data-name="品牌 Logo" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="696,276" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer20 layer62">
                              <div class="div0">
                                <div class="layer5" id="2:171" data-name="Rectangle" data-node-type="10">
                                  <div class="layer5">
                                    <div class="layer495"></div>
                                  </div>
                                </div>
                                <div class="layer538 layer565" id="2:172" data-name="Vector" data-node-type="6">
                                  <svg style="position:absolute;top:-1.11px;left:-1.11px" width="17.2679" height="18.2223" viewBox="-1.1133 -1.1133 17.2679 18.2223">
                                    <use href="#p72" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                                <div class="layer538 layer566" id="2:173" data-name="Vector" data-node-type="6">
                                  <svg style="position:absolute;top:-1.1px;left:-1.11px" width="10.2265" height="8.6133" viewBox="-1.1133 -1.1 10.2265 8.6133">
                                    <use href="#p73" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer236" id="2:174" data-name="欢迎标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer848 layer849">
                              <div class="div1" data-pagx-text="欢迎回来" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:124px;color:#1B2A3B;font-family:'pagx-font-f5';font-size:28px;line-height:1" data-pagx-text-part="1">{{
      text("欢迎回来")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer237" id="2:175" data-name="欢迎副标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer848 layer850">
                              <div class="div1" data-pagx-text="登录后可发布闲置、收藏心仪好物" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:82.5px;color:#7A8CA0;font-family:'pagx-font-f1';font-size:13px;line-height:1" data-pagx-text-part="1">{{
      text("登录后可发布闲置、收藏心仪好物")
    }}</span></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer238" id="2:176" data-name="表单项 - 用户名" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="540,434" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer63">
                      <div class="div0">
                        <div class="layer431" id="2:176__layout" data-name="__layout">
                          <div class="layer166 layer239" id="2:177" data-name="标签 - 用户名" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer749 layer760">
                              <div class="div1" data-pagx-text="用户名" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("用户名")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer240" id="2:178" data-name="输入框 - 用户名" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="540,458" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer496"></div>
                            <div class="div2" id="2:178__clip_mask"></div>
                            <div style="position:absolute;width:360px;height:48px;clip-path:url(#clip74)" id="2:178__clip" data-name="__clip">
                              <div class="layer20 layer64">
                                <div class="layer732">
                                  <div class="layer166 layer175" id="2:179" data-name="图标 - 用户" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="556,474" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer567" id="2:180" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg17" width="8" height="8" viewBox="-1.4 -1.4 8 8">
                                            <ellipse cx="2.6" cy="2.6" rx="2.6" ry="2.6" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer568" id="2:181" data-name="Vector" data-node-type="6">
                                          <div class="layer6">
                                            <svg class="svg18" width="11.1092" height="5.0546" viewBox="-0.7546 -0.7 11.1092 5.0546">
                                              <use href="#p75" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer241" id="2:182" data-name="占位文字 - 用户名" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer761">
                                      <input class="ardot-input" type="text" v-model="logic.form.username" placeholder="请输入学号或昵称" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="364" height="52" viewBox="-2 -2 364 52">
                              <defs>
                                <clipPath id="sclip76">
                                  <rect width="360" height="48" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip76)">
                                <rect width="360" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer238" id="2:183" data-name="表单项 - 密码" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="540,534" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer63">
                      <div class="div0">
                        <div class="layer431" id="2:183__layout" data-name="__layout">
                          <div class="layer166 layer239" id="2:184" data-name="标签 - 密码" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer749 layer760">
                              <div class="div1" data-pagx-text="密码" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("密码")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer240" id="2:185" data-name="输入框 - 密码" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="540,558" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer496"></div>
                            <div class="div2" id="2:185__clip_mask"></div>
                            <div style="position:absolute;width:360px;height:48px;clip-path:url(#clip77)" id="2:185__clip" data-name="__clip">
                              <div class="layer20 layer64">
                                <div class="layer732">
                                  <div class="layer166 layer175" id="2:186" data-name="图标 - 锁" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="556,574" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer569" id="2:187" data-name="Rectangle" data-node-type="10">
                                          <div class="layer7">
                                            <svg class="svg17" width="12.4" height="9.2" viewBox="-1.4 -1.4 12.4 9.2">
                                              <rect width="9.6" height="6.4" rx="2" ry="2" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer570" id="2:188" data-name="Vector" data-node-type="6">
                                          <div class="layer8">
                                            <svg class="svg20" width="6.2169" height="5.2073" viewBox="-0.7084 -0.7 6.2169 5.2073">
                                              <use href="#p78" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer242" id="2:189" data-name="占位文字 - 密码" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer762">
                                      <input class="ardot-input" type="password" v-model="logic.form.password" placeholder="请输入 6-16 位密码" />
                                    </div>
                                  </div>
                                  <div class="layer166 layer175" id="2:190" data-name="图标 - 显示密码" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="868,574" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer571" id="2:191" data-name="Vector" data-node-type="6">
                                          <div class="layer9">
                                            <svg class="svg21" width="13.8024" height="9.8" viewBox="-0.7012 -0.7 13.8024 9.8">
                                              <use href="#p79" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer572" id="2:192" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg17" width="6.4" height="6.4" viewBox="-1.4 -1.4 6.4 6.4">
                                            <ellipse cx="1.8" cy="1.8" rx="1.8" ry="1.8" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="364" height="52" viewBox="-2 -2 364 52">
                              <defs>
                                <clipPath id="sclip80">
                                  <rect width="360" height="48" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip80)">
                                <rect width="360" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer243" id="2:193" data-name="操作区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="540,634" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer65">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:16px;box-sizing:border-box;width:360px;height:114px" id="2:193__layout" data-name="__layout">
                          <div class="layer166 layer240" id="2:194" data-name="登录按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="540,634" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:10px;left:0;width:360px;height:48px;filter:blur(12px);background-color:rgba(46,140,240,0.28);border-radius:24px"></div>
                            <svg class="div1" width="360" height="48" viewBox="0 0 360 48">
                              <rect width="360" height="48" rx="24" ry="24" fill="url(#grad81)"/>
                            </svg>
                            <div class="div2" id="2:194__clip_mask"></div>
                            <div style="position:absolute;width:360px;height:48px;clip-path:url(#clip82)" id="2:194__clip" data-name="__clip">
                              <div class="layer20 layer64">
                                <div class="flex0 flex2">
                                  <div class="layer166 layer244" id="2:195" data-name="按钮文字 - 登录" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="登 录" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text370" data-pagx-text-part="1">{{
      text("登 录")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer245" id="2:196" data-name="注册引导" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="540,698" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer66">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:center;align-items:center;gap:6px;box-sizing:border-box;width:360px;height:18px" id="2:196__layout" data-name="__layout">
                                  <div class="layer166 layer214" id="2:197" data-name="文字 - 还没有账号" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="还没有账号？" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text373" data-pagx-text-part="1">{{
      text("还没有账号？")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer183" id="2:198" data-name="文字 - 立即注册" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="立即注册" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text27" data-pagx-text-part="1">{{
      text("立即注册")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer239" id="2:199" data-name="协议说明" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer848 layer851">
                              <div class="div1" data-pagx-text="登录即代表同意《用户协议》与《隐私政策》" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:70px;color:#A9B8C6;font-family:'pagx-font-f1';font-size:11px;line-height:1" data-pagx-text-part="1">{{
      text("登录即代表同意《用户协议》与《隐私政策》")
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
</template>
