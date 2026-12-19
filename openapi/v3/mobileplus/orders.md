---
title: 创建代扣订单
description: 商户侧申请高速手机+代扣
---

# {{ $frontmatter.title }} {#post}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| json {data-required} | object {data-tooltip="对应PHP的array"} | 声明请求的`JSON`数据结构
| appid {data-required data-indent=1} | string | 公众账号ID
| openid {data-required data-indent=1} | string | 用户标识
| sub_appid {data-indent=1} | string | 子商户公众号ID
| sub_mchid {data-indent=1} | string | 子商户号
| body {data-required data-indent=1} | string | 商品描述
| detail {data-indent=1} | string | 商品详情
| attach {data-indent=1} | string | 附加数据
| out_trade_no {data-required data-indent=1} | string | 商户订单号
| total_fee {data-required data-indent=1} | integer | 订单金额
| currency {data-indent=1} | string | 货币类型
| goods_tag {data-indent=1} | string | 订单优惠标记
| notify_url {data-required data-indent=1} | string | 回调通知地址
| contract_no {data-required data-indent=1} | string | 签约号
| scene_info {data-required data-indent=1} | object {data-tooltip="对应PHP的array"} | 场景信息
| mobile_plus_info {data-required data-indent=2} | object {data-tooltip="对应PHP的array"} | 高速手机+场景信息
| plate_number {data-required data-indent=3} | string | 车牌号
| plate_color {data-required data-indent=3} | string | 车牌颜色<br/>`UNKNOWN` \| `BLUE` \| `YELLOW` \| `BLACK` \| `WHITE` \| `GREEN` \| `LIMEGREEN` 枚举值之一
| start_time {data-required data-indent=3} | string | 入站时间
| end_time {data-required data-indent=3} | string | 出站时间
| channel_type {data-indent=3} | string | 通道类型<br/>`UNKNOWN` \| `MOBILE_PLUS` 枚举值之一
| car_type {data-required data-indent=3} | string | 车辆类型<br/>`UNKNOWN` \| `CAR` \| `TRUCK` 枚举值之一
| entrance {data-required data-indent=3} | string | 入口名称
| exit {data-required data-indent=3} | string | 出口名称
| carrying_capacity {data-indent=3} | integer | 承载人数
| carrying_range {data-indent=3} | string | 荷载范围
| client_ip {data-indent=1} | string | 终端IP
| device_id {data-indent=1} | string | 设备ID
| outer_id {data-indent=1} | string | 商户侧用户标识
| version {data-indent=1} | string | 接口版本号

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->mobileplus->orders->postAsync([
  'json' => [
    'appid'        => 'wx8888888888888888',
    'openid'       => 'oUpF8uMuAJO_M2pxb1Q9zNjWeS6o',
    'sub_appid'    => 'wx8888888888888888',
    'sub_mchid'    => '1900000109',
    'body'         => '高速通行费',
    'detail'       => 'example_detail',
    'attach'       => 'example_attach',
    'out_trade_no' => '1217752501201407033233368018',
    'total_fee'    => 100,
    'currency'     => 'CNY',
    'goods_tag'    => 'example_goods_tag',
    'notify_url'   => 'https://example.com/pay/notify',
    'contract_no'  => 'EE088059BBC9141264F8D14293AD6C4B',
    'scene_info'   => [
      'mobile_plus_info' => [
        'plate_number'      => '粤B888888',
        'plate_color'       => 'UNKNOWN',
        'start_time'        => '2017-08-26T09:43:39+08:00',
        'end_time'          => '2017-08-26T10:43:39+08:00',
        'channel_type'      => 'UNKNOWN',
        'car_type'          => 'UNKNOWN',
        'entrance'          => '沿江深圳-大铲湾',
        'exit'              => '广珠东线-珠海站',
        'carrying_capacity' => 5,
        'carrying_range'    => '6-12',
      ],
    ],
    'client_ip'    => '8.8.8.8',
    'device_id'    => 'example_device_id',
    'outer_id'     => 'example_outer_id',
    'version'      => '1.0',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/mobileplus/orders')->postAsync([
  'json' => [
    'appid'        => 'wx8888888888888888',
    'openid'       => 'oUpF8uMuAJO_M2pxb1Q9zNjWeS6o',
    'sub_appid'    => 'wx8888888888888888',
    'sub_mchid'    => '1900000109',
    'body'         => '高速通行费',
    'detail'       => 'example_detail',
    'attach'       => 'example_attach',
    'out_trade_no' => '1217752501201407033233368018',
    'total_fee'    => 100,
    'currency'     => 'CNY',
    'goods_tag'    => 'example_goods_tag',
    'notify_url'   => 'https://example.com/pay/notify',
    'contract_no'  => 'EE088059BBC9141264F8D14293AD6C4B',
    'scene_info'   => [
      'mobile_plus_info' => [
        'plate_number'      => '粤B888888',
        'plate_color'       => 'UNKNOWN',
        'start_time'        => '2017-08-26T09:43:39+08:00',
        'end_time'          => '2017-08-26T10:43:39+08:00',
        'channel_type'      => 'UNKNOWN',
        'car_type'          => 'UNKNOWN',
        'entrance'          => '沿江深圳-大铲湾',
        'exit'              => '广珠东线-珠海站',
        'carrying_capacity' => 5,
        'carrying_range'    => '6-12',
      ],
    ],
    'client_ip'    => '8.8.8.8',
    'device_id'    => 'example_device_id',
    'outer_id'     => 'example_outer_id',
    'version'      => '1.0',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/mobileplus/orders']->postAsync([
  'json' => [
    'appid'        => 'wx8888888888888888',
    'openid'       => 'oUpF8uMuAJO_M2pxb1Q9zNjWeS6o',
    'sub_appid'    => 'wx8888888888888888',
    'sub_mchid'    => '1900000109',
    'body'         => '高速通行费',
    'detail'       => 'example_detail',
    'attach'       => 'example_attach',
    'out_trade_no' => '1217752501201407033233368018',
    'total_fee'    => 100,
    'currency'     => 'CNY',
    'goods_tag'    => 'example_goods_tag',
    'notify_url'   => 'https://example.com/pay/notify',
    'contract_no'  => 'EE088059BBC9141264F8D14293AD6C4B',
    'scene_info'   => [
      'mobile_plus_info' => [
        'plate_number'      => '粤B888888',
        'plate_color'       => 'UNKNOWN',
        'start_time'        => '2017-08-26T09:43:39+08:00',
        'end_time'          => '2017-08-26T10:43:39+08:00',
        'channel_type'      => 'UNKNOWN',
        'car_type'          => 'UNKNOWN',
        'entrance'          => '沿江深圳-大铲湾',
        'exit'              => '广珠东线-珠海站',
        'carrying_capacity' => 5,
        'carrying_range'    => '6-12',
      ],
    ],
    'client_ip'    => '8.8.8.8',
    'device_id'    => 'example_device_id',
    'outer_id'     => 'example_outer_id',
    'version'      => '1.0',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->mobileplus->orders->post([
  'json' => [
    'appid'        => 'wx8888888888888888',
    'openid'       => 'oUpF8uMuAJO_M2pxb1Q9zNjWeS6o',
    'sub_appid'    => 'wx8888888888888888',
    'sub_mchid'    => '1900000109',
    'body'         => '高速通行费',
    'detail'       => 'example_detail',
    'attach'       => 'example_attach',
    'out_trade_no' => '1217752501201407033233368018',
    'total_fee'    => 100,
    'currency'     => 'CNY',
    'goods_tag'    => 'example_goods_tag',
    'notify_url'   => 'https://example.com/pay/notify',
    'contract_no'  => 'EE088059BBC9141264F8D14293AD6C4B',
    'scene_info'   => [
      'mobile_plus_info' => [
        'plate_number'      => '粤B888888',
        'plate_color'       => 'UNKNOWN',
        'start_time'        => '2017-08-26T09:43:39+08:00',
        'end_time'          => '2017-08-26T10:43:39+08:00',
        'channel_type'      => 'UNKNOWN',
        'car_type'          => 'UNKNOWN',
        'entrance'          => '沿江深圳-大铲湾',
        'exit'              => '广珠东线-珠海站',
        'carrying_capacity' => 5,
        'carrying_range'    => '6-12',
      ],
    ],
    'client_ip'    => '8.8.8.8',
    'device_id'    => 'example_device_id',
    'outer_id'     => 'example_outer_id',
    'version'      => '1.0',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/mobileplus/orders')->post([
  'json' => [
    'appid'        => 'wx8888888888888888',
    'openid'       => 'oUpF8uMuAJO_M2pxb1Q9zNjWeS6o',
    'sub_appid'    => 'wx8888888888888888',
    'sub_mchid'    => '1900000109',
    'body'         => '高速通行费',
    'detail'       => 'example_detail',
    'attach'       => 'example_attach',
    'out_trade_no' => '1217752501201407033233368018',
    'total_fee'    => 100,
    'currency'     => 'CNY',
    'goods_tag'    => 'example_goods_tag',
    'notify_url'   => 'https://example.com/pay/notify',
    'contract_no'  => 'EE088059BBC9141264F8D14293AD6C4B',
    'scene_info'   => [
      'mobile_plus_info' => [
        'plate_number'      => '粤B888888',
        'plate_color'       => 'UNKNOWN',
        'start_time'        => '2017-08-26T09:43:39+08:00',
        'end_time'          => '2017-08-26T10:43:39+08:00',
        'channel_type'      => 'UNKNOWN',
        'car_type'          => 'UNKNOWN',
        'entrance'          => '沿江深圳-大铲湾',
        'exit'              => '广珠东线-珠海站',
        'carrying_capacity' => 5,
        'carrying_range'    => '6-12',
      ],
    ],
    'client_ip'    => '8.8.8.8',
    'device_id'    => 'example_device_id',
    'outer_id'     => 'example_outer_id',
    'version'      => '1.0',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/mobileplus/orders']->post([
  'json' => [
    'appid'        => 'wx8888888888888888',
    'openid'       => 'oUpF8uMuAJO_M2pxb1Q9zNjWeS6o',
    'sub_appid'    => 'wx8888888888888888',
    'sub_mchid'    => '1900000109',
    'body'         => '高速通行费',
    'detail'       => 'example_detail',
    'attach'       => 'example_attach',
    'out_trade_no' => '1217752501201407033233368018',
    'total_fee'    => 100,
    'currency'     => 'CNY',
    'goods_tag'    => 'example_goods_tag',
    'notify_url'   => 'https://example.com/pay/notify',
    'contract_no'  => 'EE088059BBC9141264F8D14293AD6C4B',
    'scene_info'   => [
      'mobile_plus_info' => [
        'plate_number'      => '粤B888888',
        'plate_color'       => 'UNKNOWN',
        'start_time'        => '2017-08-26T09:43:39+08:00',
        'end_time'          => '2017-08-26T10:43:39+08:00',
        'channel_type'      => 'UNKNOWN',
        'car_type'          => 'UNKNOWN',
        'entrance'          => '沿江深圳-大铲湾',
        'exit'              => '广珠东线-珠海站',
        'carrying_capacity' => 5,
        'carrying_range'    => '6-12',
      ],
    ],
    'client_ip'    => '8.8.8.8',
    'device_id'    => 'example_device_id',
    'outer_id'     => 'example_outer_id',
    'version'      => '1.0',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| appid | string | 公众账号ID
| sub_mchid | string | 子商户号
| sub_appid | string | 子商户公众账号ID

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4070039068) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4070039553)
