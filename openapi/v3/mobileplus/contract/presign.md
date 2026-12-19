---
title: 预签约
description: 商户侧预签约
---

# {{ $frontmatter.title }} {#post}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| json {data-required} | object {data-tooltip="对应PHP的array"} | 声明请求的`JSON`数据结构
| appid {data-required data-indent=1} | string | 公众账号ID
| openid {data-indent=1} | string | 用户标识
| sub_mchid {data-indent=1} | string | 子商户号
| sub_appid {data-indent=1} | string | 子商户公众号ID
| sub_openid {data-indent=1} | string | 子商户AppID下的用户标识
| plan_id {data-required data-indent=1} | string | 签约方案ID
| out_contract_code {data-required data-indent=1} | string | 商户侧合同号
| notify_url {data-required data-indent=1} | string | 回调通知地址
| sign_scene {data-indent=1} | string | 签约场景<br/>`UNKNOWN` \| `MINIPROGRAM` \| `APP` 枚举值之一
| plate {data-required data-indent=1} | object {data-tooltip="对应PHP的array"} | 车牌信息
| plate_no {data-required data-indent=2} | string | 车牌号
| plate_color {data-required data-indent=2} | string | 车牌颜色<br/>`UNKNOWN` \| `BLUE` \| `YELLOW` \| `BLACK` \| `WHITE` \| `GREEN` \| `LIMEGREEN` 枚举值之一
| car_type {data-required data-indent=2} | string | 车辆类型<br/>`UNKNOWN` \| `CAR` \| `TRUCK` 枚举值之一

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->mobileplus->contract->presign->postAsync([
  'json' => [
    'appid'             => 'wx8888888888888888',
    'openid'            => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'         => '1900000109',
    'sub_appid'         => 'wx8888888888888888',
    'sub_openid'        => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'           => '101164396123311331',
    'out_contract_code' => '20190806125346',
    'notify_url'        => 'https://www.weixin.qq.com/wxpay/pay',
    'sign_scene'        => 'UNKNOWN',
    'plate'             => [
      'plate_no'    => '京A12345',
      'plate_color' => 'UNKNOWN',
      'car_type'    => 'UNKNOWN',
    ],
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/mobileplus/contract/presign')->postAsync([
  'json' => [
    'appid'             => 'wx8888888888888888',
    'openid'            => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'         => '1900000109',
    'sub_appid'         => 'wx8888888888888888',
    'sub_openid'        => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'           => '101164396123311331',
    'out_contract_code' => '20190806125346',
    'notify_url'        => 'https://www.weixin.qq.com/wxpay/pay',
    'sign_scene'        => 'UNKNOWN',
    'plate'             => [
      'plate_no'    => '京A12345',
      'plate_color' => 'UNKNOWN',
      'car_type'    => 'UNKNOWN',
    ],
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/mobileplus/contract/presign']->postAsync([
  'json' => [
    'appid'             => 'wx8888888888888888',
    'openid'            => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'         => '1900000109',
    'sub_appid'         => 'wx8888888888888888',
    'sub_openid'        => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'           => '101164396123311331',
    'out_contract_code' => '20190806125346',
    'notify_url'        => 'https://www.weixin.qq.com/wxpay/pay',
    'sign_scene'        => 'UNKNOWN',
    'plate'             => [
      'plate_no'    => '京A12345',
      'plate_color' => 'UNKNOWN',
      'car_type'    => 'UNKNOWN',
    ],
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->mobileplus->contract->presign->post([
  'json' => [
    'appid'             => 'wx8888888888888888',
    'openid'            => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'         => '1900000109',
    'sub_appid'         => 'wx8888888888888888',
    'sub_openid'        => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'           => '101164396123311331',
    'out_contract_code' => '20190806125346',
    'notify_url'        => 'https://www.weixin.qq.com/wxpay/pay',
    'sign_scene'        => 'UNKNOWN',
    'plate'             => [
      'plate_no'    => '京A12345',
      'plate_color' => 'UNKNOWN',
      'car_type'    => 'UNKNOWN',
    ],
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/mobileplus/contract/presign')->post([
  'json' => [
    'appid'             => 'wx8888888888888888',
    'openid'            => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'         => '1900000109',
    'sub_appid'         => 'wx8888888888888888',
    'sub_openid'        => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'           => '101164396123311331',
    'out_contract_code' => '20190806125346',
    'notify_url'        => 'https://www.weixin.qq.com/wxpay/pay',
    'sign_scene'        => 'UNKNOWN',
    'plate'             => [
      'plate_no'    => '京A12345',
      'plate_color' => 'UNKNOWN',
      'car_type'    => 'UNKNOWN',
    ],
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/mobileplus/contract/presign']->post([
  'json' => [
    'appid'             => 'wx8888888888888888',
    'openid'            => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'         => '1900000109',
    'sub_appid'         => 'wx8888888888888888',
    'sub_openid'        => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'           => '101164396123311331',
    'out_contract_code' => '20190806125346',
    'notify_url'        => 'https://www.weixin.qq.com/wxpay/pay',
    'sign_scene'        => 'UNKNOWN',
    'plate'             => [
      'plate_no'    => '京A12345',
      'plate_color' => 'UNKNOWN',
      'car_type'    => 'UNKNOWN',
    ],
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| pre_sign_token {data-required} | string | 预签约码

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4070039012) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4070039293)
