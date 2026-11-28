<script setup>
import { onMounted, ref } from 'vue'
import { useRegisterLogic } from './RegisterLogic.js'

const logic = useRegisterLogic()
const root = ref(null)
const { text } = logic

onMounted(() => logic.mount(root.value))
</script>

<template>
  <div ref="root" class="ardot-page" data-ardot-frame="2:229">
<div class="layer0" id="2:229" data-name="注册页 · 居中卡片布局" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="0,0" data-stack-counter-sizing="fixed" data-stack-mode="vertical" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
    <div class="layer20 layer21">
      <div class="div0">
        <div class="bg0 bg1"></div>
        <div class="layer801" id="2:229__layout" data-name="__layout">
          <div style="position:absolute;top:-180px;left:-120px;width:460px;height:460px;filter:blur(40px)" id="2:230" data-name="氛围光晕 左上" data-cocraft-width-size-type="fixed" data-stack-positioning="absolute" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="-120,-180" data-cocraft-height-size-type="fixed" data-node-type="4">
            <div class="layer492"></div>
            <div class="div2" id="2:230__clip_mask"></div>
            <div style="position:absolute;clip-path:url(#clip83)" id="2:230__clip" data-name="__clip"></div>
          </div>
          <div style="position:absolute;top:680px;left:1120px;width:460px;height:460px;filter:blur(45px)" id="2:231" data-name="氛围光晕 右下" data-cocraft-width-size-type="fixed" data-stack-positioning="absolute" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="1120,680" data-cocraft-height-size-type="fixed" data-node-type="4">
            <div style="position:absolute;top:0;left:0;width:460px;height:460px;background-color:#E4F1FF;border-radius:230px"></div>
            <div class="div2" id="2:231__clip_mask"></div>
            <div style="position:absolute;clip-path:url(#clip84)" id="2:231__clip" data-name="__clip"></div>
          </div>
          <div class="layer166 layer246" id="2:232" data-name="注册卡片" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fixed" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="40.000000" data-page-offset="480,157" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="20.000000" data-stack-reverse-z-index="false" data-stack-padding-right="40.000000" data-stack-vertical-padding="40.000000" data-stack-padding-bottom="40.000000">
            <div style="position:absolute;top:18px;left:0;width:480px;height:710px;filter:blur(24px);background-color:rgba(23,74,125,0.1);border-radius:28px"></div>
            <div style="position:absolute;top:6px;left:0;width:480px;height:710px;filter:blur(9px);background-color:rgba(23,74,125,0.06);border-radius:28px"></div>
            <div style="position:absolute;top:0;left:0;width:480px;height:710px;background-color:#FFFFFF;border-radius:28px"></div>
            <div class="div2" id="2:232__clip_mask"></div>
            <div style="position:absolute;width:480px;height:710px;clip-path:url(#clip85)" id="2:232__clip" data-name="__clip">
              <div class="layer20 layer67">
                <div style="position:relative;top:0;left:0;display:flex;flex-direction:column;align-items:center;gap:20px;box-sizing:border-box;width:480px;height:710px;padding:40px">
                  <div class="layer166 layer247" id="2:233" data-name="卡片头部" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,197" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="12.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer68">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:12px;box-sizing:border-box;width:400px;height:128px" id="2:233__layout" data-name="__layout">
                          <div class="layer166 layer235" id="2:234" data-name="品牌 Logo" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="696,197" data-cocraft-height-size-type="fixed" data-node-type="4">
                            <div class="layer20 layer62">
                              <div class="div0">
                                <div class="layer5" id="2:235" data-name="Rectangle" data-node-type="10">
                                  <div class="layer5">
                                    <div class="layer495"></div>
                                  </div>
                                </div>
                                <div class="layer538 layer573" id="2:236" data-name="Vector" data-node-type="6">
                                  <svg class="div1" width="14" height="14.6044" viewBox="0 0 14 14.6044">
                                    <use href="#p86" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                                <div class="layer538 layer574" id="2:237" data-name="Vector" data-node-type="6">
                                  <svg style="position:absolute;top:-1.15px;left:-1.16px" width="9.1278" height="8.0139" viewBox="-1.1639 -1.15 9.1278 8.0139">
                                    <use href="#p87" fill="#FFFFFF"/>
                                  </svg>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer248" id="2:238" data-name="注册标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer848 layer852">
                              <div class="div1" data-pagx-text="创建校园账号" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Bold" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:122px;color:#1B2A3B;font-family:'pagx-font-f0';font-size:26px;line-height:1" data-pagx-text-part="1">{{
      text("创建校园账号")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer249" id="2:239" data-name="注册副标题" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer848 layer853">
                              <div class="div1" data-pagx-text="使用校内身份注册，闲置交易更放心" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:2px;left:96px;color:#7A8CA0;font-family:'pagx-font-f1';font-size:13px;line-height:1" data-pagx-text-part="1">{{
      text("使用校内身份注册，闲置交易更放心")
    }}</span></div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer250" id="2:240" data-name="表单项 - 用户名" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,345" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer69">
                      <div class="div0">
                        <div class="layer434" id="2:240__layout" data-name="__layout">
                          <div class="layer166 layer251" id="2:241" data-name="标签 - 用户名" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer749 layer763">
                              <div class="div1" data-pagx-text="用户名" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("用户名")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer252" id="2:242" data-name="输入框 - 用户名" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="520,369" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer499"></div>
                            <div class="div2" id="2:242__clip_mask"></div>
                            <div style="position:absolute;width:400px;height:48px;clip-path:url(#clip88)" id="2:242__clip" data-name="__clip">
                              <div class="layer20 layer70">
                                <div class="layer734">
                                  <div class="layer166 layer175" id="2:243" data-name="图标 - 用户" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="536,385" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer567" id="2:244" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg17" width="8" height="8" viewBox="-1.4 -1.4 8 8">
                                            <ellipse cx="2.6" cy="2.6" rx="2.6" ry="2.6" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer568" id="2:245" data-name="Vector" data-node-type="6">
                                          <div class="layer6">
                                            <svg class="svg18" width="11.1092" height="5.0546" viewBox="-0.7546 -0.7 11.1092 5.0546">
                                              <use href="#p75" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer253" id="2:246" data-name="占位文字 - 用户名" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer764">
                                      <input class="ardot-input" type="text" v-model="logic.form.username" placeholder="请输入学号或校园邮箱" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="404" height="52" viewBox="-2 -2 404 52">
                              <defs>
                                <clipPath id="sclip89">
                                  <rect width="400" height="48" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip89)">
                                <rect width="400" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer250" id="2:247" data-name="表单项 - 用户昵称" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,437" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer69">
                      <div class="div0">
                        <div class="layer434" id="2:247__layout" data-name="__layout">
                          <div class="layer166 layer251" id="2:248" data-name="标签 - 用户昵称" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer749 layer763">
                              <div class="div1" data-pagx-text="用户昵称" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("用户昵称")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer252" id="2:249" data-name="输入框 - 用户昵称" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="520,461" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer499"></div>
                            <div class="div2" id="2:249__clip_mask"></div>
                            <div style="position:absolute;width:400px;height:48px;clip-path:url(#clip90)" id="2:249__clip" data-name="__clip">
                              <div class="layer20 layer70">
                                <div class="layer734">
                                  <div class="layer166 layer175" id="2:250" data-name="图标 - 昵称" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="536,477" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer575" id="2:251" data-name="Ellipse" data-node-type="9">
                                          <svg class="svg17" width="14.4" height="14.4" viewBox="-1.4 -1.4 14.4 14.4">
                                            <ellipse cx="5.8" cy="5.8" rx="5.8" ry="5.8" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                          </svg>
                                        </div>
                                        <div class="layer538 layer576" id="2:252" data-name="Ellipse" data-node-type="9">
                                          <div class="layer500"></div>
                                        </div>
                                        <div class="layer538 layer577" id="2:253" data-name="Ellipse" data-node-type="9">
                                          <div class="layer500"></div>
                                        </div>
                                        <div class="layer538 layer578" id="2:254" data-name="Vector" data-node-type="6">
                                          <svg style="position:absolute;top:-0.74px;left:-0.74px" width="5.8857" height="2.6428" viewBox="-0.7428 -0.7428 5.8857 2.6428">
                                            <use href="#p91" fill="#9AAEBF"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer253" id="2:255" data-name="占位文字 - 用户昵称" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer764">
                                      <input class="ardot-input" type="text" v-model="logic.form.nickname" placeholder="给自己取个昵称，2-12 个字" />
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <svg class="svg19" width="404" height="52" viewBox="-2 -2 404 52">
                              <defs>
                                <clipPath id="sclip92">
                                  <rect width="400" height="48" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip92)">
                                <rect width="400" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer250" id="2:256" data-name="表单项 - 密码" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,529" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer69">
                      <div class="div0">
                        <div class="layer434" id="2:256__layout" data-name="__layout">
                          <div class="layer166 layer251" id="2:257" data-name="标签 - 密码" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer749 layer763">
                              <div class="div1" data-pagx-text="密码" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("密码")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer252" id="2:258" data-name="输入框 - 密码" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="520,553" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer499"></div>
                            <div class="div2" id="2:258__clip_mask"></div>
                            <div style="position:absolute;width:400px;height:48px;clip-path:url(#clip93)" id="2:258__clip" data-name="__clip">
                              <div class="layer20 layer70">
                                <div class="layer734">
                                  <div class="layer166 layer175" id="2:259" data-name="图标 - 锁" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="536,569" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer569" id="2:260" data-name="Rectangle" data-node-type="10">
                                          <div class="layer7">
                                            <svg class="svg17" width="12.4" height="9.2" viewBox="-1.4 -1.4 12.4 9.2">
                                              <rect width="9.6" height="6.4" rx="2" ry="2" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer570" id="2:261" data-name="Vector" data-node-type="6">
                                          <div class="layer8">
                                            <svg class="svg20" width="6.2169" height="5.2073" viewBox="-0.7084 -0.7 6.2169 5.2073">
                                              <use href="#p78" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer254" id="2:262" data-name="占位文字 - 密码" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer765">
                                      <input class="ardot-input" type="password" v-model="logic.form.password" placeholder="请输入 6-16 位密码" />
                                    </div>
                                  </div>
                                  <div class="layer166 layer175" id="2:263" data-name="图标 - 显示密码" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="888,569" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer571" id="2:264" data-name="Vector" data-node-type="6">
                                          <div class="layer9">
                                            <svg class="svg21" width="13.8024" height="9.8" viewBox="-0.7012 -0.7 13.8024 9.8">
                                              <use href="#p79" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer572" id="2:265" data-name="Ellipse" data-node-type="9">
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
                            <svg class="svg19" width="404" height="52" viewBox="-2 -2 404 52">
                              <defs>
                                <clipPath id="sclip94">
                                  <rect width="400" height="48" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip94)">
                                <rect width="400" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer250" id="2:266" data-name="表单项 - 确认密码" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,621" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="8.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer69">
                      <div class="div0">
                        <div class="layer434" id="2:266__layout" data-name="__layout">
                          <div class="layer166 layer251" id="2:267" data-name="标签 - 确认密码" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer749 layer763">
                              <div class="div1" data-pagx-text="确认密码" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text351" data-pagx-text-part="1">{{
      text("确认密码")
    }}</span></div>
                            </div>
                          </div>
                          <div class="layer166 layer252" id="2:268" data-name="输入框 - 确认密码" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="16.000000" data-page-offset="520,645" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="10.000000" data-stack-reverse-z-index="false" data-stack-padding-right="16.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer499"></div>
                            <div class="div2" id="2:268__clip_mask"></div>
                            <div style="position:absolute;width:400px;height:48px;clip-path:url(#clip95)" id="2:268__clip" data-name="__clip">
                              <div class="layer20 layer70">
                                <div class="layer734">
                                  <div class="layer166 layer175" id="2:269" data-name="图标 - 确认锁" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="536,661" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer569" id="2:270" data-name="Rectangle" data-node-type="10">
                                          <div class="layer7">
                                            <svg class="svg17" width="12.4" height="9.2" viewBox="-1.4 -1.4 12.4 9.2">
                                              <rect width="9.6" height="6.4" rx="2" ry="2" fill="none" stroke="#9AAEBF" stroke-width="1.4"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer570" id="2:271" data-name="Vector" data-node-type="6">
                                          <div class="layer8">
                                            <svg class="svg20" width="6.2169" height="5.2073" viewBox="-0.7084 -0.7 6.2169 5.2073">
                                              <use href="#p78" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer579" id="2:272" data-name="Vector" data-node-type="6">
                                          <svg style="position:absolute;top:-0.67px;left:-0.66px" width="4.1228" height="3.2228" viewBox="-0.6578 -0.665 4.1228 3.2228">
                                            <use href="#p96" fill="#9AAEBF"/>
                                          </svg>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                  <div class="layer166 layer254" id="2:273" data-name="占位文字 - 确认密码" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="1.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="layer749 layer765">
                                      <input class="ardot-input" type="password" v-model="logic.form.confirmPassword" placeholder="请再次输入密码" />
                                    </div>
                                  </div>
                                  <div class="layer166 layer175" id="2:274" data-name="图标 - 显示密码" data-cocraft-width-size-type="fixed" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-page-offset="888,661" data-cocraft-height-size-type="fixed" data-node-type="4">
                                    <div class="layer20 layer28">
                                      <div class="div0">
                                        <div class="layer538 layer571" id="2:275" data-name="Vector" data-node-type="6">
                                          <div class="layer9">
                                            <svg class="svg21" width="13.8024" height="9.8" viewBox="-0.7012 -0.7 13.8024 9.8">
                                              <use href="#p79" fill="#9AAEBF"/>
                                            </svg>
                                          </div>
                                        </div>
                                        <div class="layer538 layer572" id="2:276" data-name="Ellipse" data-node-type="9">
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
                            <svg class="svg19" width="404" height="52" viewBox="-2 -2 404 52">
                              <defs>
                                <clipPath id="sclip97">
                                  <rect width="400" height="48" rx="12"/>
                                </clipPath>
                              </defs>
                              <g clip-path="url(#sclip97)">
                                <rect width="400" height="48" rx="12" ry="12" fill="none" stroke="#E6F0F7" stroke-width="2"/>
                              </g>
                            </svg>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="layer166 layer255" id="2:277" data-name="操作区" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,713" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="vertical" data-stack-primary-sizing="resize-to-fit-with-implicit-size" data-stack-counter-spacing="infinity" data-stack-primary-align-items="min" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="min" data-stack-spacing="16.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                    <div class="layer20 layer71">
                      <div class="div0">
                        <div style="position:absolute;display:flex;flex-direction:column;align-items:center;gap:16px;box-sizing:border-box;width:400px;height:114px" id="2:277__layout" data-name="__layout">
                          <div class="layer166 layer252" id="2:278" data-name="注册按钮" data-cocraft-height-size-type="fixed" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,713" data-stack-counter-sizing="fixed" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="0.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div style="position:absolute;top:10px;left:0;width:400px;height:48px;filter:blur(12px);background-color:rgba(46,140,240,0.28);border-radius:24px"></div>
                            <svg class="div1" width="400" height="48" viewBox="0 0 400 48">
                              <rect width="400" height="48" rx="24" ry="24" fill="url(#grad98)"/>
                            </svg>
                            <div class="div2" id="2:278__clip_mask"></div>
                            <div style="position:absolute;width:400px;height:48px;clip-path:url(#clip99)" id="2:278__clip" data-name="__clip">
                              <div class="layer20 layer70">
                                <div class="flex0 flex3">
                                  <div class="layer166 layer244" id="2:279" data-name="按钮文字 - 注册" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="注 册" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text370" data-pagx-text-part="1">{{
      text("注 册")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer256" id="2:280" data-name="返回登录引导" data-cocraft-height-size-type="hug" data-cocraft-width-size-type="fill" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-stack-borders-take-space="false" data-node-type="4" data-stack-horizontal-padding="0.000000" data-page-offset="520,777" data-stack-counter-sizing="resize-to-fit-with-implicit-size" data-stack-positioning="auto" data-stack-mode="horizontal" data-stack-primary-sizing="fixed" data-stack-counter-spacing="infinity" data-stack-primary-align-items="center" data-stack-counter-align-content="auto" data-stack-wrap="no-wrap" data-stack-counter-align-items="center" data-stack-spacing="6.000000" data-stack-reverse-z-index="false" data-stack-padding-right="0.000000" data-stack-vertical-padding="0.000000" data-stack-padding-bottom="0.000000">
                            <div class="layer20 layer72">
                              <div class="div0">
                                <div style="position:absolute;display:flex;flex-direction:row;justify-content:center;align-items:center;gap:6px;box-sizing:border-box;width:400px;height:18px" id="2:280__layout" data-name="__layout">
                                  <div class="layer166 layer257" id="2:281" data-name="文字 - 已有账号" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="已有账号？" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text373" data-pagx-text-part="1">{{
      text("已有账号？")
    }}</span></div>
                                  </div>
                                  <div class="layer166 layer183" id="2:282" data-name="文字 - 返回登录" data-cocraft-width-size-type="hug" data-text-auto-resize="width-and-height" data-stack-positioning="auto" data-stack-child-align-self="auto" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                                    <div class="div1" data-pagx-text="返回登录" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Medium" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span class="text27" data-pagx-text-part="1">{{
      text("返回登录")
    }}</span></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div class="layer166 layer251" id="2:283" data-name="协议说明" data-cocraft-width-size-type="fill" data-text-auto-resize="height" data-stack-positioning="auto" data-stack-child-align-self="stretch" data-stack-child-primary-grow="0.000000" data-cocraft-height-size-type="hug" data-node-type="13">
                            <div class="layer848 layer854">
                              <div class="div1" data-pagx-text="注册即代表同意《用户协议》与《隐私政策》" data-pagx-font-family="Noto Sans SC" data-pagx-font-style="Regular" data-pagx-faux-bold="0" data-pagx-faux-italic="0"><span style="position:absolute;top:1px;left:90px;color:#A9B8C6;font-family:'pagx-font-f1';font-size:11px;line-height:1" data-pagx-text-part="1">{{
      text("注册即代表同意《用户协议》与《隐私政策》")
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
