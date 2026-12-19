---
title: 解约
description: 商户侧解约（在途单未结清返回解约中，商户不得当失败重试）
---

# {{ $frontmatter.title }} {#post}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| json {data-required} | object {data-tooltip="对应PHP的array"} | 声明请求的`JSON`数据结构
| openid {data-required data-indent=1} | string | 用户标识
| sub_mchid {data-indent=1} | string | 子商户号
| sub_openid {data-indent=1} | string | 子商户AppID下的用户标识
| contract_no {data-required data-indent=1} | string | 签约协议号
| terminate_scene {data-indent=1} | string | 解约场景<br/>`UNKNOWN` \| `MERCHANT_TERMINATE` 枚举值之一

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->mobileplus->contract->terminatecontract->postAsync([
  'json' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'       => '1900000109',
    'sub_openid'      => 'oUpF8uMuAJOM2pxb1Q',
    'contract_no'     => '2045011120563805041758214605',
    'terminate_scene' => 'UNKNOWN',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/mobileplus/contract/terminatecontract')->postAsync([
  'json' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'       => '1900000109',
    'sub_openid'      => 'oUpF8uMuAJOM2pxb1Q',
    'contract_no'     => '2045011120563805041758214605',
    'terminate_scene' => 'UNKNOWN',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/mobileplus/contract/terminatecontract']->postAsync([
  'json' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'       => '1900000109',
    'sub_openid'      => 'oUpF8uMuAJOM2pxb1Q',
    'contract_no'     => '2045011120563805041758214605',
    'terminate_scene' => 'UNKNOWN',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->mobileplus->contract->terminatecontract->post([
  'json' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'       => '1900000109',
    'sub_openid'      => 'oUpF8uMuAJOM2pxb1Q',
    'contract_no'     => '2045011120563805041758214605',
    'terminate_scene' => 'UNKNOWN',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/mobileplus/contract/terminatecontract')->post([
  'json' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'       => '1900000109',
    'sub_openid'      => 'oUpF8uMuAJOM2pxb1Q',
    'contract_no'     => '2045011120563805041758214605',
    'terminate_scene' => 'UNKNOWN',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/mobileplus/contract/terminatecontract']->post([
  'json' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'sub_mchid'       => '1900000109',
    'sub_openid'      => 'oUpF8uMuAJOM2pxb1Q',
    'contract_no'     => '2045011120563805041758214605',
    'terminate_scene' => 'UNKNOWN',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| error_message | string | 错误文案

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4070039052) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4070039492)
