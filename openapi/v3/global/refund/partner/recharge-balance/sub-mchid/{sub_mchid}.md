---
title: 商家充值退款余额查询
description: 机构可通过调用此接口查询自身的充值退款外币账户实时余额和对应外币币种。
---

# {{ $frontmatter.title }} {#get}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| base_uri | string | 声明接入点`https://apihk.mch.weixin.qq.com/`(香港接入)
| sub_mchid {data-required} | string | 特约商户号

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->global->refund->partner->rechargeBalance->subMchid->_sub_mchid_->getAsync([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'sub_mchid' => '1900000109',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/global/refund/partner/recharge-balance/sub-mchid/{sub_mchid}')->getAsync([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'sub_mchid' => '1900000109',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/global/refund/partner/recharge-balance/sub-mchid/{sub_mchid}']->getAsync([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'sub_mchid' => '1900000109',
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->global->refund->partner->rechargeBalance->subMchid->_sub_mchid_->get([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'sub_mchid' => '1900000109',
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/global/refund/partner/recharge-balance/sub-mchid/{sub_mchid}')->get([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'sub_mchid' => '1900000109',
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/global/refund/partner/recharge-balance/sub-mchid/{sub_mchid}']->get([
  'base_uri' => 'https://apihk.mch.weixin.qq.com/', // 接入点(香港接入)
  'sub_mchid' => '1900000109',
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| remaining_amount {data-required} | integer | 账户可用余额
| currency {data-required} | string | 货币类型

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/global/v3/zh/4013068934) [官方文档](https://pay.weixin.qq.com/doc/global/v3/zh/4013068943) [官方文档](https://pay.weixin.qq.com/doc/global/v3/zh/4013068949) [官方文档](https://pay.weixin.qq.com/doc/global/v3/zh/4013068951) [官方文档](https://pay.weixin.qq.com/doc/global/v3/zh/4013068956) [官方文档](https://pay.weixin.qq.com/doc/global/v3/zh/4013068962)
