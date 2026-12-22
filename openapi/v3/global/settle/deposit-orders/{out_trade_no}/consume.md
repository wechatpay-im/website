---
title: 押金消费
description: 消费押金，剩余押金退回
---

# {{ $frontmatter.title }} {#post}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| base_uri | string | 声明接入点`https://apihk.mch.weixin.qq.com/`(香港接入)
| out_trade_no {data-required} | string | 商户订单号
| json {data-required} | object {data-tooltip="对应PHP的array"} | 声明请求的`JSON`数据结构
| consume_amount {data-required data-indent=1} | string | 押金消费金额
| consume_amount_currency {data-required data-indent=1} | string | 押金消费币种
| sp_appid {data-required data-indent=1} | string | 机构APPID
| sub_appid {data-indent=1} | string | 子商户APPID
| sub_mchid {data-required data-indent=1} | string | 子商户号

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->global->settle->depositOrders->_out_trade_no_->consume->postAsync([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'out_trade_no' => '1217752501201407033233368018',
  'json' => [
    'consume_amount'          => '9990',
    'consume_amount_currency' => 'HKD',
    'sp_appid'                => 'wx8888888888888888',
    'sub_appid'               => 'wx8888888888888888',
    'sub_mchid'               => '1900000109',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/global/settle/deposit-orders/{out_trade_no}/consume')->postAsync([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'out_trade_no' => '1217752501201407033233368018',
  'json' => [
    'consume_amount'          => '9990',
    'consume_amount_currency' => 'HKD',
    'sp_appid'                => 'wx8888888888888888',
    'sub_appid'               => 'wx8888888888888888',
    'sub_mchid'               => '1900000109',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/global/settle/deposit-orders/{out_trade_no}/consume']->postAsync([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'out_trade_no' => '1217752501201407033233368018',
  'json' => [
    'consume_amount'          => '9990',
    'consume_amount_currency' => 'HKD',
    'sp_appid'                => 'wx8888888888888888',
    'sub_appid'               => 'wx8888888888888888',
    'sub_mchid'               => '1900000109',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->global->settle->depositOrders->_out_trade_no_->consume->post([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'out_trade_no' => '1217752501201407033233368018',
  'json' => [
    'consume_amount'          => '9990',
    'consume_amount_currency' => 'HKD',
    'sp_appid'                => 'wx8888888888888888',
    'sub_appid'               => 'wx8888888888888888',
    'sub_mchid'               => '1900000109',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/global/settle/deposit-orders/{out_trade_no}/consume')->post([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'out_trade_no' => '1217752501201407033233368018',
  'json' => [
    'consume_amount'          => '9990',
    'consume_amount_currency' => 'HKD',
    'sp_appid'                => 'wx8888888888888888',
    'sub_appid'               => 'wx8888888888888888',
    'sub_mchid'               => '1900000109',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/global/settle/deposit-orders/{out_trade_no}/consume']->post([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'out_trade_no' => '1217752501201407033233368018',
  'json' => [
    'consume_amount'          => '9990',
    'consume_amount_currency' => 'HKD',
    'sp_appid'                => 'wx8888888888888888',
    'sub_appid'               => 'wx8888888888888888',
    'sub_mchid'               => '1900000109',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| consumption_state | string | 押金消费状态<br/>`REVERSED` \| `SETTLING` \| `CONSUMED` 枚举值之一
| total_amount | string | 押金标价金额
| total_amount_currency | string | 押金标价币种
| transaction_id | string | 微信订单号
| out_trade_no | string | 商户订单号
| success_time | string | 支付成功时间
| consume_amount | string | 押金消费标价金额
| consume_amount_currency | string | 押金消费标价币种
| consume_time | string | 押金消费时间

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/global/v3/zh/4039006281)
