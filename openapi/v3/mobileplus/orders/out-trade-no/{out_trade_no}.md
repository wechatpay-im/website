---
title: 查询订单详情
description: 商户按商户订单号查询高速手机+代扣订单
---

# {{ $frontmatter.title }} {#get}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| out_trade_no {data-required} | string | 商户订单号
| query | object {data-tooltip="对应PHP的array"} | 声明请求的查询参数
| sub_mchid {data-indent=1} | string | 子商户号

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->mobileplus->orders->outTradeNo->_out_trade_no_->getAsync([
  'out_trade_no' => '1217752501201407033233368018',
  'query' => [
    'sub_mchid' => '1900000109',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/mobileplus/orders/out-trade-no/{out_trade_no}')->getAsync([
  'out_trade_no' => '1217752501201407033233368018',
  'query' => [
    'sub_mchid' => '1900000109',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/mobileplus/orders/out-trade-no/{out_trade_no}']->getAsync([
  'out_trade_no' => '1217752501201407033233368018',
  'query' => [
    'sub_mchid' => '1900000109',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->mobileplus->orders->outTradeNo->_out_trade_no_->get([
  'out_trade_no' => '1217752501201407033233368018',
  'query' => [
    'sub_mchid' => '1900000109',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/mobileplus/orders/out-trade-no/{out_trade_no}')->get([
  'out_trade_no' => '1217752501201407033233368018',
  'query' => [
    'sub_mchid' => '1900000109',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/mobileplus/orders/out-trade-no/{out_trade_no}']->get([
  'out_trade_no' => '1217752501201407033233368018',
  'query' => [
    'sub_mchid' => '1900000109',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| appid | string | 公众账号ID
| mchid {data-required} | string | 商户号
| sub_mchid | string | 子商户号
| sub_appid | string | 子商户公众号ID
| out_trade_no {data-required} | string | 商户订单号
| transaction_id | string | 微信支付订单号
| contract_no {data-required} | string | 签约号
| body | string | 商品描述
| detail | string | 商品详情
| attach | string | 附加数据
| trade_type {data-required} | string | 交易类型<br/>`PAP` 枚举值
| trade_state {data-required} | string | 交易状态<br/>`SUCCESS` \| `ACCEPTED` \| `PAY_FAIL` \| `REFUND` \| `CLOSED` 枚举值之一
| trade_state_desc | string | 交易状态描述
| bank_type | string | 付款银行
| success_time | string | 支付完成时间
| payer | object {data-tooltip="对应PHP的array"} | 支付者
| openid {data-required data-indent=1} | string | 用户标识
| amount {data-required} | object {data-tooltip="对应PHP的array"} | 订单金额
| total {data-required data-indent=1} | integer | 订单总金额
| currency {data-indent=1} | string | 货币类型
| device_id | string | 设备ID
| outer_id | string | 商户侧用户标识
| scene_info {data-required} | object {data-tooltip="对应PHP的array"} | 场景信息
| mobile_plus_info {data-required data-indent=1} | object {data-tooltip="对应PHP的array"} | 高速手机+场景信息
| plate_number {data-required data-indent=2} | string | 车牌号
| plate_color {data-required data-indent=2} | string | 车牌颜色<br/>`UNKNOWN` \| `BLUE` \| `YELLOW` \| `BLACK` \| `WHITE` \| `GREEN` \| `LIMEGREEN` 枚举值之一
| start_time {data-required data-indent=2} | string | 入站时间
| end_time {data-required data-indent=2} | string | 出站时间
| channel_type {data-indent=2} | string | 通道类型<br/>`UNKNOWN` \| `MOBILE_PLUS` 枚举值之一
| car_type {data-required data-indent=2} | string | 车辆类型<br/>`UNKNOWN` \| `CAR` \| `TRUCK` 枚举值之一
| entrance {data-required data-indent=2} | string | 入口名称
| exit {data-required data-indent=2} | string | 出口名称
| carrying_capacity {data-indent=2} | integer | 承载人数
| carrying_range {data-indent=2} | string | 荷载范围

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4070042584) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4070042620)
