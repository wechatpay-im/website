---
title: 通过商户签约号查询签约信息
description: 商户侧通过商户签约号查询签约信息
---

# {{ $frontmatter.title }} {#get}

{{ $frontmatter.description }}

| 请求参数 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| query {data-required} | object {data-tooltip="对应PHP的array"} | 声明请求的查询参数
| openid {data-indent=1} | string | 用户标识
| plan_id {data-required data-indent=1} | string | 签约方案ID
| out_contract_no {data-required data-indent=1} | string | 商户侧签约号

{.im-table #request}

::: code-group

```php [异步纯链式]
$instance->v3->mobileplus->contract->querycontractbyoutcontractno->getAsync([
  'query' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'         => '101164396123311331',
    'out_contract_no' => '20190806125346',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步声明式]
$instance->chain('v3/mobileplus/contract/querycontractbyoutcontractno')->getAsync([
  'query' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'         => '101164396123311331',
    'out_contract_no' => '20190806125346',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [异步属性式]
$instance['v3/mobileplus/contract/querycontractbyoutcontractno']->getAsync([
  'query' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'         => '101164396123311331',
    'out_contract_no' => '20190806125346',
  ],
])
->then(static function(\Psr\Http\Message\ResponseInterface $response) {
  print_r(json_decode((string) $response->getBody(), true));
})
->wait();
```

```php [同步纯链式]
$response = $instance->v3->mobileplus->contract->querycontractbyoutcontractno->get([
  'query' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'         => '101164396123311331',
    'out_contract_no' => '20190806125346',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步声明式]
$response = $instance->chain('v3/mobileplus/contract/querycontractbyoutcontractno')->get([
  'query' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'         => '101164396123311331',
    'out_contract_no' => '20190806125346',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

```php [同步属性式]
$response = $instance['v3/mobileplus/contract/querycontractbyoutcontractno']->get([
  'query' => [
    'openid'          => 'oUpF8uMuAJOM2pxb1Q',
    'plan_id'         => '101164396123311331',
    'out_contract_no' => '20190806125346',
  ],
]);
print_r(json_decode((string) $response->getBody(), true));
```

:::

| 返回字典 | 类型 {.type} | 描述 {.desc}
| --- | --- | ---
| contract_no | string | 签约协议号
| appid | string | 公众账号ID
| openid {data-required} | string | 用户标识
| sub_mchid | string | 子商户号
| sub_appid | string | 子商户公众号ID
| sub_openid | string | 子商户AppID下的用户标识
| plan_id {data-required} | string | 签约方案ID
| contract_state {data-required} | string | 签约状态<br/>`UNKNOWN` \| `NOT_SIGNED` \| `SIGNED` \| `TERMINATED` 枚举值之一
| create_time | string | 签约时间
| out_contract_no {data-required} | string | 商户侧签约号
| cancel_time | string | 解约时间
| plate | object {data-tooltip="对应PHP的array"} | 签约车牌
| plate_no {data-required data-indent=1} | string | 车牌号
| plate_color {data-required data-indent=1} | string | 车牌颜色<br/>`UNKNOWN` \| `BLUE` \| `YELLOW` \| `BLACK` \| `WHITE` \| `GREEN` \| `LIMEGREEN` 枚举值之一
| car_type {data-required data-indent=1} | string | 车辆类型<br/>`UNKNOWN` \| `CAR` \| `TRUCK` 枚举值之一
| plate_bind_time {data-required} | string | 车牌绑定时间

{.im-table #response}

参阅 [官方文档](https://pay.weixin.qq.com/doc/v3/merchant/4070039034) [官方文档](https://pay.weixin.qq.com/doc/v3/partner/4070039402)
