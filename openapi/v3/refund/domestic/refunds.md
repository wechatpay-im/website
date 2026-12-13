---
title: 申请退款
description: 当交易发生之后一年内，由于买家或者卖家的原因需要退款时，卖家可以通过退款接口将支付金额退还给买家，微信支付将在收到退款请求并且验证成功之后，将支付款按原路退还至买家账号上。
---

# {{ $frontmatter.title }} {#post}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| json {data-required} | object {data-tooltip="对应PHP的array"} | 声明请求的`JSON`数据结构
| sub_mchid {data-indent=1} | string | 子商户号
| transaction_id {data-indent=1} | string | 微信支付订单号
| out_trade_no {data-indent=1} | string | 商户订单号
| out_refund_no {data-required data-indent=1} | string | 商户退款单号
| reason {data-indent=1} | string | 退款原因
| notify_url {data-indent=1} | string | 退款结果回调url
| funds_account {data-indent=1} | string | 退款资金来源<br/>`AVAILABLE` \| `UNSETTLED` \| `PREPAID` 枚举值之一
| amount {data-required data-indent=1} | object {data-tooltip="对应PHP的array"} | 金额信息
| refund {data-required data-indent=2} | integer | 退款金额
| from {data-indent=2} | object[] {data-tooltip="对应PHP的array"} | 退款出资账户及金额
| account {data-required data-indent=3} | string | 出资账户类型<br/>`AVAILABLE` \| `UNAVAILABLE` 枚举值之一
| amount {data-required data-indent=3} | integer | 出资金额
| total {data-required data-indent=2} | integer | 原订单金额
| currency {data-required data-indent=2} | string | 退款币种
| account {data-indent=2} | string | 出资账户类型
| amount {data-indent=2} | integer | 出资金额
| goods_detail {data-indent=1} | object[] {data-tooltip="对应PHP的array"} | 退款商品
| merchant_goods_id {data-required data-indent=2} | string | 商户侧商品编码
| wechatpay_goods_id {data-indent=2} | string | 微信侧商品编码
| goods_name {data-indent=2} | string | 商品名称
| unit_price {data-required data-indent=2} | integer | 商品单价
| refund_amount {data-required data-indent=2} | integer | 商品退款金额
| refund_quantity {data-required data-indent=2} | integer | 商品退货数量

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->refund->domestic->refunds->postAsync([
  'json' => [
    'sub_mchid'      => '1900000109',
    'transaction_id' => '1217752501201407033233368018',
    'out_trade_no'   => '1217752501201407033233368018',
    'out_refund_no'  => '1217752501201407033233368018',
    'reason'         => '商品已售完',
    'notify_url'     => 'https://weixin.qq.com',
    'funds_account'  => 'AVAILABLE',
    'amount'         => [
      'refund'   => 888,
      'from'     => [[
        'account' => 'AVAILABLE',
        'amount'  => 444,
      ],],
      'total'    => 888,
      'currency' => 'CNY',
      'account'  => '',
      'amount'   => 0,
    ],
    'goods_detail'   => [[
      'merchant_goods_id'  => '1217752501201407033233368018',
      'wechatpay_goods_id' => '1001',
      'goods_name'         => 'iPhone6s 16G',
      'unit_price'         => 528800,
      'refund_amount'      => 528800,
      'refund_quantity'    => 1,
    ],],
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/refund/domestic/refunds')->postAsync([
  'json' => [
    'sub_mchid'      => '1900000109',
    'transaction_id' => '1217752501201407033233368018',
    'out_trade_no'   => '1217752501201407033233368018',
    'out_refund_no'  => '1217752501201407033233368018',
    'reason'         => '商品已售完',
    'notify_url'     => 'https://weixin.qq.com',
    'funds_account'  => 'AVAILABLE',
    'amount'         => [
      'refund'   => 888,
      'from'     => [[
        'account' => 'AVAILABLE',
        'amount'  => 444,
      ],],
      'total'    => 888,
      'currency' => 'CNY',
      'account'  => '',
      'amount'   => 0,
    ],
    'goods_detail'   => [[
      'merchant_goods_id'  => '1217752501201407033233368018',
      'wechatpay_goods_id' => '1001',
      'goods_name'         => 'iPhone6s 16G',
      'unit_price'         => 528800,
      'refund_amount'      => 528800,
      'refund_quantity'    => 1,
    ],],
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/refund/domestic/refunds']->postAsync([
  'json' => [
    'sub_mchid'      => '1900000109',
    'transaction_id' => '1217752501201407033233368018',
    'out_trade_no'   => '1217752501201407033233368018',
    'out_refund_no'  => '1217752501201407033233368018',
    'reason'         => '商品已售完',
    'notify_url'     => 'https://weixin.qq.com',
    'funds_account'  => 'AVAILABLE',
    'amount'         => [
      'refund'   => 888,
      'from'     => [[
        'account' => 'AVAILABLE',
        'amount'  => 444,
      ],],
      'total'    => 888,
      'currency' => 'CNY',
      'account'  => '',
      'amount'   => 0,
    ],
    'goods_detail'   => [[
      'merchant_goods_id'  => '1217752501201407033233368018',
      'wechatpay_goods_id' => '1001',
      'goods_name'         => 'iPhone6s 16G',
      'unit_price'         => 528800,
      'refund_amount'      => 528800,
      'refund_quantity'    => 1,
    ],],
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->refund->domestic->refunds->post([
  'json' => [
    'sub_mchid'      => '1900000109',
    'transaction_id' => '1217752501201407033233368018',
    'out_trade_no'   => '1217752501201407033233368018',
    'out_refund_no'  => '1217752501201407033233368018',
    'reason'         => '商品已售完',
    'notify_url'     => 'https://weixin.qq.com',
    'funds_account'  => 'AVAILABLE',
    'amount'         => [
      'refund'   => 888,
      'from'     => [[
        'account' => 'AVAILABLE',
        'amount'  => 444,
      ],],
      'total'    => 888,
      'currency' => 'CNY',
      'account'  => '',
      'amount'   => 0,
    ],
    'goods_detail'   => [[
      'merchant_goods_id'  => '1217752501201407033233368018',
      'wechatpay_goods_id' => '1001',
      'goods_name'         => 'iPhone6s 16G',
      'unit_price'         => 528800,
      'refund_amount'      => 528800,
      'refund_quantity'    => 1,
    ],],
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/refund/domestic/refunds')->post([
  'json' => [
    'sub_mchid'      => '1900000109',
    'transaction_id' => '1217752501201407033233368018',
    'out_trade_no'   => '1217752501201407033233368018',
    'out_refund_no'  => '1217752501201407033233368018',
    'reason'         => '商品已售完',
    'notify_url'     => 'https://weixin.qq.com',
    'funds_account'  => 'AVAILABLE',
    'amount'         => [
      'refund'   => 888,
      'from'     => [[
        'account' => 'AVAILABLE',
        'amount'  => 444,
      ],],
      'total'    => 888,
      'currency' => 'CNY',
      'account'  => '',
      'amount'   => 0,
    ],
    'goods_detail'   => [[
      'merchant_goods_id'  => '1217752501201407033233368018',
      'wechatpay_goods_id' => '1001',
      'goods_name'         => 'iPhone6s 16G',
      'unit_price'         => 528800,
      'refund_amount'      => 528800,
      'refund_quantity'    => 1,
    ],],
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/refund/domestic/refunds']->post([
  'json' => [
    'sub_mchid'      => '1900000109',
    'transaction_id' => '1217752501201407033233368018',
    'out_trade_no'   => '1217752501201407033233368018',
    'out_refund_no'  => '1217752501201407033233368018',
    'reason'         => '商品已售完',
    'notify_url'     => 'https://weixin.qq.com',
    'funds_account'  => 'AVAILABLE',
    'amount'         => [
      'refund'   => 888,
      'from'     => [[
        'account' => 'AVAILABLE',
        'amount'  => 444,
      ],],
      'total'    => 888,
      'currency' => 'CNY',
      'account'  => '',
      'amount'   => 0,
    ],
    'goods_detail'   => [[
      'merchant_goods_id'  => '1217752501201407033233368018',
      'wechatpay_goods_id' => '1001',
      'goods_name'         => 'iPhone6s 16G',
      'unit_price'         => 528800,
      'refund_amount'      => 528800,
      'refund_quantity'    => 1,
    ],],
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| refund_id {data-required} | string | 微信支付退款号
| out_refund_no {data-required} | string | 商户退款单号
| transaction_id {data-required} | string | 微信支付订单号
| out_trade_no {data-required} | string | 商户订单号
| channel {data-required} | string | 退款渠道<br/>`ORIGINAL` \| `BALANCE` \| `OTHER_BALANCE` \| `OTHER_BANKCARD` 枚举值之一
| user_received_account {data-required} | string | 退款入账账户
| success_time | string | 退款成功时间
| create_time {data-required} | string | 退款创建时间
| status {data-required} | string | 退款状态<br/>`SUCCESS` \| `CLOSED` \| `PROCESSING` \| `ABNORMAL` 枚举值之一
| funds_account | string | 资金账户<br/>`UNSETTLED` \| `AVAILABLE` \| `UNAVAILABLE` \| `OPERATION` \| `BASIC` \| `ECNY_BASIC` 枚举值之一
| amount {data-required} | object {data-tooltip="对应PHP的array"} | 金额信息
| total {data-required data-indent=1} | integer | 订单金额
| refund {data-required data-indent=1} | integer | 退款金额
| from {data-indent=1} | object[] {data-tooltip="对应PHP的array"} | 退款出资账户及金额
| account {data-required data-indent=2} | string | 出资账户类型<br/>`AVAILABLE` \| `UNAVAILABLE` 枚举值之一
| amount {data-required data-indent=2} | integer | 出资金额
| payer_total {data-required data-indent=1} | integer | 用户支付金额
| payer_refund {data-required data-indent=1} | integer | 用户退款金额
| settlement_refund {data-required data-indent=1} | integer | 应结退款金额
| settlement_total {data-required data-indent=1} | integer | 应结订单金额
| discount_refund {data-required data-indent=1} | integer | 优惠退款金额
| currency {data-required data-indent=1} | string | 退款币种
| refund_fee {data-indent=1} | number | 手续费退款金额
| account {data-indent=1} | string | 出资账户类型
| amount {data-indent=1} | integer | 出资金额
| promotion_detail | object[] {data-tooltip="对应PHP的array"} | 优惠退款信息
| promotion_id {data-required data-indent=1} | string | 券ID
| scope {data-required data-indent=1} | string | 优惠范围<br/>`GLOBAL` \| `SINGLE` 枚举值之一
| type {data-required data-indent=1} | string | 优惠类型<br/>`COUPON` \| `DISCOUNT` 枚举值之一
| amount {data-required data-indent=1} | integer | 优惠券面额
| refund_amount {data-required data-indent=1} | integer | 优惠退款金额
| goods_detail {data-indent=1} | object[] {data-tooltip="对应PHP的array"} | 商品列表
| merchant_goods_id {data-required data-indent=2} | string | 商户侧商品编码
| wechatpay_goods_id {data-indent=2} | string | 微信侧商品编码
| goods_name {data-indent=2} | string | 商品名称
| unit_price {data-required data-indent=2} | integer | 商品单价
| refund_amount {data-required data-indent=2} | integer | 商品退款金额
| refund_quantity {data-required data-indent=2} | integer | 商品退货数量
| wechatpay_goods_id {data-indent=1} | string | 微信侧商品编码
| goods_name {data-indent=1} | string | 商品名称
| unit_price {data-indent=1} | integer | 商品单价
| refund_quantity {data-indent=1} | integer | 商品退货数量
| merchant_goods_id {data-indent=1} | string | 商户侧商品编码

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012552567) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012556524) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012557131) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012587971) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012647461) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012791862) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012791883) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012791903) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4012810597) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4013070371) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4013071036) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4013421148) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4013421249) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4013421340) [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4013421410) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012709253) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012739034) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012759673) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012759727) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012760121) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012760207) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012760527) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012760545) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4012886219) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013080238) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013080625) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013138987) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013163605) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013462113) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013462183) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013462256) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4013462579) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4017150848)
