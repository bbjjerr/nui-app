<template>
  <view class="content">
    <view>这是从vscode的uniapp的页面</view>
    <button @click="handle">点击我</button>
    <uni-card>
      <text
        >这是一个基础卡片示例，内容较少，此示例展示了一个没有任何属性不带阴影的卡片。</text
      >
    </uni-card>
  </view>
</template>

<script setup>
import { ref } from "vue";

const handle = () => {
  console.log("按钮被点击了");
};
</script>

<style>
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}
</style>
