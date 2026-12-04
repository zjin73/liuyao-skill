#!/usr/bin/env python3
"""
六爻古筮公式化排盘与规则初判引擎（严格依《古筮真诠》+《增删卜易》体系）

支持输入：
1. --yaos: 自初爻至上爻的6个字符，如 "101O0X" (1=少阳, 0=少阴, O=老阳动, X=老阴动)
   或逗号分隔如 "单,拆,重,单,交,拆" / "少阳,少阴,老阳,少阳,老阴,少阴"
2. --month: 月建地支 (如 "寅", "卯", ..., "丑")
3. --day: 日柱干支 (如 "甲子", "庚寅", ...)
4. --yongshen: 可选，手动指定六亲用神 ("父母"/"官鬼"/"兄弟"/"妻财"/"子孙"/"世爻"/"应爻")

输出：完整的本卦/变卦、八宫世应、六亲、伏神藏爻、六神、旬空、月破、日冲(暗动/日破)、
四时旺衰分级、吉凶层生旺墓绝/进退/三绊/反伏吟/三合局、特殊日月组合、灾卦信号与心念爻定位。
"""

import argparse
import json
from typing import Dict, List, Optional, Tuple

TIANGAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"]
DIZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"]

ZHI_WUXING = {
    "子": "水", "亥": "水",
    "寅": "木", "卯": "木",
    "巳": "火", "午": "火",
    "申": "金", "酉": "金",
    "丑": "土", "辰": "土", "未": "土", "戌": "土",
}

WUXING_SHENG = {"金": "水", "水": "木", "木": "火", "火": "土", "土": "金"}
WUXING_KE = {"金": "木", "木": "土", "土": "水", "水": "火", "火": "金"}

CHONG_MAP = {
    "子": "午", "午": "子", "丑": "未", "未": "丑",
    "寅": "申", "申": "寅", "卯": "酉", "酉": "卯",
    "辰": "戌", "戌": "辰", "巳": "亥", "亥": "巳",
}

HE_MAP = {
    "子": "丑", "丑": "子", "寅": "亥", "亥": "寅",
    "卯": "戌", "戌": "卯", "辰": "酉", "酉": "辰",
    "巳": "申", "申": "巳", "午": "未", "未": "午",
}

SANHE_SETS = [
    ({"申", "子", "辰"}, "水", "子"),
    ({"巳", "酉", "丑"}, "金", "酉"),
    ({"寅", "午", "戌"}, "火", "午"),
    ({"亥", "卯", "未"}, "木", "卯"),
]

# 经卦三爻(初->上): 1=阳, 0=阴
TRIGRAMS = {
    "111": ("乾", "金"),
    "000": ("坤", "土"),
    "010": ("坎", "水"),
    "101": ("离", "火"),
    "011": ("巽", "木"),
    "100": ("震", "木"),
    "001": ("艮", "土"),
    "110": ("兑", "金"),
}

# 后天八卦反吟对冲 (第37章校正)
HOUTIAN_CHONG = {
    "乾": "巽", "巽": "乾",
    "震": "兑", "兑": "震",
    "艮": "坤", "坤": "艮",
    "离": "坎", "坎": "离",
}

# 浑天甲子纳地支 (初->三 / 四->六)
NAJIA = {
    "乾": (["子", "寅", "辰"], ["午", "申", "戌"]),
    "坤": (["未", "巳", "卯"], ["丑", "亥", "酉"]),
    "震": (["子", "寅", "辰"], ["午", "申", "戌"]),
    "巽": (["丑", "亥", "酉"], ["未", "巳", "卯"]),
    "坎": (["寅", "辰", "午"], ["申", "戌", "子"]),
    "离": (["卯", "丑", "亥"], ["酉", "未", "巳"]),
    "艮": (["辰", "午", "申"], ["戌", "子", "寅"]),
    "兑": (["巳", "卯", "丑"], ["亥", "酉", "未"]),
}

# 八宫64卦表: (宫名, 宫五行, [(卦名, 上卦, 下卦, 世爻1-6, 顺序号0-7)])
BAGONG_DATA = {
    "乾": ("金", [
        ("乾为天", "乾", "乾", 6), ("天风姤", "乾", "巽", 1), ("天山遁", "乾", "艮", 2), ("天地否", "乾", "坤", 3),
        ("风地观", "巽", "坤", 4), ("山地剥", "艮", "坤", 5), ("火地晋", "离", "坤", 4), ("火天大有", "离", "乾", 3),
    ]),
    "坤": ("土", [
        ("坤为地", "坤", "坤", 6), ("地雷复", "坤", "震", 1), ("地泽临", "坤", "兑", 2), ("地天泰", "坤", "乾", 3),
        ("雷天大壮", "震", "乾", 4), ("泽天夬", "兑", "乾", 5), ("水天需", "坎", "乾", 4), ("水地比", "坎", "坤", 3),
    ]),
    "震": ("木", [
        ("震为雷", "震", "震", 6), ("雷地豫", "震", "坤", 1), ("雷水解", "震", "坎", 2), ("雷风恒", "震", "巽", 3),
        ("地风升", "坤", "巽", 4), ("水风井", "坎", "巽", 5), ("泽风大过", "兑", "巽", 4), ("泽雷随", "兑", "震", 3),
    ]),
    "巽": ("木", [
        ("巽为风", "巽", "巽", 6), ("风天小畜", "巽", "乾", 1), ("风火家人", "巽", "离", 2), ("风雷益", "巽", "震", 3),
        ("天雷无妄", "乾", "震", 4), ("火雷噬嗑", "离", "震", 5), ("山雷颐", "艮", "震", 4), ("山风蛊", "艮", "巽", 3),
    ]),
    "坎": ("水", [
        ("坎为水", "坎", "坎", 6), ("水泽节", "坎", "兑", 1), ("水雷屯", "坎", "震", 2), ("水火既济", "坎", "离", 3),
        ("泽火革", "兑", "离", 4), ("雷火丰", "震", "离", 5), ("地火明夷", "坤", "离", 4), ("地水师", "坤", "坎", 3),
    ]),
    "离": ("火", [
        ("离为火", "离", "离", 6), ("火山旅", "离", "艮", 1), ("火风鼎", "离", "巽", 2), ("火水未济", "离", "坎", 3),
        ("山水蒙", "艮", "坎", 4), ("风水涣", "巽", "坎", 5), ("天水讼", "乾", "坎", 4), ("天火同人", "乾", "离", 3),
    ]),
    "艮": ("土", [
        ("艮为山", "艮", "艮", 6), ("山火贲", "艮", "离", 1), ("山天大畜", "艮", "乾", 2), ("山泽损", "艮", "兑", 3),
        ("火泽睽", "离", "兑", 4), ("天泽履", "乾", "兑", 5), ("风泽中孚", "巽", "兑", 4), ("风山渐", "巽", "艮", 3),
    ]),
    "兑": ("金", [
        ("兑为泽", "兑", "兑", 6), ("泽水困", "兑", "坎", 1), ("泽地萃", "兑", "坤", 2), ("泽山咸", "兑", "艮", 3),
        ("水山蹇", "坎", "艮", 4), ("地山谦", "坤", "艮", 5), ("雷山小过", "震", "艮", 4), ("雷泽归妹", "震", "兑", 3),
    ]),
}

GUA_LOOKUP: Dict[Tuple[str, str], dict] = {}
GONG_HEAD: Dict[str, dict] = {}
for gong, (wx, lst) in BAGONG_DATA.items():
    for idx, (name, up, down, shi) in enumerate(lst):
        ying = ((shi + 2) % 6) + 1
        tag = "六冲(纯卦)" if idx == 0 else ("游魂" if idx == 6 else ("归魂" if idx == 7 else f"{idx}世"))
        info = {
            "name": name, "gong": gong, "gong_wuxing": wx,
            "up": up, "down": down, "shi": shi, "ying": ying, "tag": tag,
            "is_liuchong": name in {"乾为天", "坤为地", "坎为水", "离为火", "艮为山", "震为雷", "巽为风", "兑为泽", "天雷无妄", "雷天大壮"},
            "is_liuhe": name in {"天地否", "地天泰", "水泽节", "泽水困", "山火贲", "火山旅", "地雷复", "雷地豫"},
        }
        GUA_LOOKUP[(up, down)] = info
        if idx == 0:
            GONG_HEAD[gong] = info

LIUSHEN_ORDER = ["青龙", "朱雀", "勾陈", "螣蛇", "白虎", "玄武"]
LIUSHEN_START = {
    "甲": 0, "乙": 0, "丙": 1, "丁": 1, "戊": 2,
    "己": 3, "庚": 4, "辛": 4, "壬": 5, "癸": 5,
}

# 十二长生（土寄水：生申旺子墓辰绝巳）
CHANGSHENG_12 = ["长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养"]
CHANGSHENG_START = {"木": "亥", "火": "寅", "金": "巳", "水": "申", "土": "申"}

# 进退神（吉凶4对 + 细节7对）
JIN_DETAIL = {("亥", "子"), ("寅", "卯"), ("巳", "午"), ("申", "酉"), ("丑", "辰"), ("辰", "未"), ("未", "戌")}
TUI_DETAIL = {(b, a) for a, b in JIN_DETAIL}
JIN_JIXIONG = {("寅", "卯"), ("申", "酉"), ("丑", "辰"), ("未", "戌")}
TUI_JIXIONG = {("卯", "寅"), ("酉", "申"), ("辰", "丑"), ("戌", "未")}

# 月令四时有气（第22章朱氏修正提示）
YUE_YOUQI = {"丑": {"子", "亥"}, "辰": {"卯", "寅"}, "未": {"午", "巳"}, "戌": {"酉", "申"}}


def get_liuqin(gong_wx: str, yao_wx: str) -> str:
    if gong_wx == yao_wx:
        return "兄弟"
    if WUXING_SHENG[yao_wx] == gong_wx:
        return "父母"
    if WUXING_SHENG[gong_wx] == yao_wx:
        return "子孙"
    if WUXING_KE[yao_wx] == gong_wx:
        return "官鬼"
    if WUXING_KE[gong_wx] == yao_wx:
        return "妻财"
    raise ValueError(f"Unknown relation: {gong_wx}, {yao_wx}")


def get_xunkong(day_ganzhi: str) -> Tuple[str, str]:
    g, z = day_ganzhi[0], day_ganzhi[1]
    gi = TIANGAN.index(g)
    zi = DIZHI.index(z)
    # 旬首地支 index = (zi - gi) % 12; 空亡为前两位
    xun_head = (zi - gi) % 12
    return DIZHI[(xun_head - 2) % 12], DIZHI[(xun_head - 1) % 12]


def get_changsheng(wx: str, zhi: str) -> str:
    st = DIZHI.index(CHANGSHENG_START[wx])
    idx = (DIZHI.index(zhi) - st) % 12
    return CHANGSHENG_12[idx]


def get_shensha(day_gan: str, day_zhi: str) -> dict:
    # 贵人: 甲戊庚牛羊, 乙己鼠猴乡, 丙丁猪鸡位, 壬癸兔蛇藏, 辛逢马虎
    guiren_map = {
        "甲": "丑未", "戊": "丑未", "庚": "丑未",
        "乙": "子申", "己": "子申",
        "丙": "亥酉", "丁": "亥酉",
        "壬": "卯巳", "癸": "卯巳",
        "辛": "午寅",
    }
    lu_map = {"甲": "寅", "乙": "卯", "丙": "巳", "戊": "巳", "丁": "午", "己": "午", "庚": "申", "辛": "酉", "壬": "亥", "癸": "子"}
    yangren_map = {"甲": "卯", "乙": "寅", "丙": "午", "戊": "午", "丁": "巳", "己": "巳", "庚": "酉", "辛": "申", "壬": "子", "癸": "亥"}
    wenchang_map = {"甲": "巳", "乙": "午", "丙": "申", "戊": "申", "丁": "酉", "己": "酉", "庚": "亥", "辛": "子", "壬": "寅", "癸": "卯"}
    if day_zhi in "申子辰":
        ma, tao, jiang, hua, zai, jie = "寅", "酉", "子", "辰", "午", "巳"
    elif day_zhi in "寅午戌":
        ma, tao, jiang, hua, zai, jie = "申", "卯", "午", "戌", "子", "亥"
    elif day_zhi in "巳酉丑":
        ma, tao, jiang, hua, zai, jie = "亥", "午", "酉", "丑", "卯", "寅"
    else:  # 亥卯未
        ma, tao, jiang, hua, zai, jie = "巳", "子", "卯", "未", "酉", "申"
    return {
        "天乙贵人": list(guiren_map[day_gan]),
        "禄神": lu_map[day_gan],
        "羊刃": yangren_map[day_gan],
        "文昌": wenchang_map[day_gan],
        "驿马": ma,
        "桃花": tao,
        "将星": jiang,
        "华盖": hua,
        "灾煞": zai,
        "劫煞": jie,
    }


def eval_month_relation(month_zhi: str, yao_zhi: str) -> dict:
    m_wx, y_wx = ZHI_WUXING[month_zhi], ZHI_WUXING[yao_zhi]
    notes = []
    score = 0
    if month_zhi == yao_zhi:
        notes.append("临月建(+2)")
        score = 2
    elif CHONG_MAP[month_zhi] == yao_zhi:
        notes.append("月破(-2)")
        score = -2
        if m_wx == y_wx:
            notes.append("破中带扶(需对轨现状,无现状按月破-2)")
    elif HE_MAP[month_zhi] == yao_zhi:
        notes.append("月合(+2)")
        score = 2
        if WUXING_KE[m_wx] == y_wx:
            notes.append("合中带克(需对轨现状,无现状按月克-1)")
    elif WUXING_SHENG[m_wx] == y_wx:
        notes.append("月生(+1)")
        score = 1
    elif m_wx == y_wx:
        notes.append("月扶(+1)")
        score = 1
    elif WUXING_KE[m_wx] == y_wx:
        notes.append("月克(-1)")
        score = -1
    else:
        notes.append("休囚(-1)")
        score = -1
    if yao_zhi in YUE_YOUQI.get(month_zhi, set()):
        notes.append(f"得{month_zhi}月气(朱注:仅子在丑/卯在辰/午在未/酉在戌偏可暗动)")
    return {"score": score, "tags": notes}


def eval_day_relation(day_zhi: str, yao_zhi: str, is_moving: bool) -> dict:
    d_wx, y_wx = ZHI_WUXING[day_zhi], ZHI_WUXING[yao_zhi]
    notes = []
    score = 0
    if day_zhi == yao_zhi:
        notes.append("临日建(+2)")
        score = 2
    elif CHONG_MAP[day_zhi] == yao_zhi:
        notes.append("日冲(静则分暗动/日破;动则冲不散)")
        score = 0  # 日冲独立判定动散/暗动
    elif HE_MAP[day_zhi] == yao_zhi:
        if is_moving:
            notes.append("日绊(动/变逢日合)")
            score = 0
        else:
            notes.append("静爻日合(+2合起)")
            score = 2
    elif WUXING_SHENG[d_wx] == y_wx:
        notes.append("日生(+1)")
        score = 1
    elif d_wx == y_wx:
        notes.append("日扶(+1)")
        score = 1
    elif WUXING_KE[d_wx] == y_wx:
        notes.append("日克(-1)")
        score = -1
    else:
        notes.append("平相(0:爻生/克日)")
        score = 0
    # 吉凶层两墓两绝一生旺(不含四土墓)
    jx_12 = []
    if y_wx == "木" and day_zhi == "未":
        jx_12.append("入日墓(未)")
    if y_wx == "火" and day_zhi == "戌":
        jx_12.append("入日墓(戌)")
    if yao_zhi == "子" and day_zhi == "巳":
        jx_12.append("绝于日(巳,从旺衰附着原则)")
    if yao_zhi == "酉" and day_zhi == "寅":
        jx_12.append("绝于日(寅,从旺衰附着原则)")
    if y_wx == "土" and day_zhi == "申":
        jx_12.append("长生于日(申,从旺衰附着原则)")
    if yao_zhi in {"辰", "未", "戌"} and day_zhi == "子":
        jx_12.append("帝旺于日(子,从旺衰附着原则)")
    return {"score": score, "tags": notes, "jx_12": jx_12}


def parse_yaos(spec: str) -> List[Tuple[int, bool]]:
    token_map = {
        "1": (1, False), "少阳": (1, False), "单": (1, False), "′": (1, False),
        "0": (0, False), "少阴": (0, False), "拆": (0, False), "″": (0, False),
        "O": (1, True), "o": (1, True), "○": (1, True), "老阳": (1, True), "重": (1, True),
        "X": (0, True), "x": (0, True), "×": (0, True), "老阴": (0, True), "交": (0, True),
    }
    if "," in spec or "，" in spec:
        parts = [p.strip() for p in spec.replace("，", ",").split(",") if p.strip()]
    else:
        parts = list(spec.strip())
    if len(parts) != 6:
        raise ValueError(f"必须提供自初爻至上爻共6个爻，当前解析到 {len(parts)} 个: {parts}")
    res = []
    for p in parts:
        if p not in token_map:
            raise ValueError(f"无法识别的爻符号: {p}")
        res.append(token_map[p])
    return res


def analyze(yaos_spec: str, month_zhi: str, day_gz: str, yongshen: Optional[str] = None) -> dict:
    yaos = parse_yaos(yaos_spec)
    day_gan, day_zhi = day_gz[0], day_gz[1]
    xk1, xk2 = get_xunkong(day_gz)
    xunkong = {xk1, xk2}

    ben_bits = "".join(str(y) for y, _ in yaos)
    bian_bits = "".join(str(1 - y if m else y) for y, m in yaos)
    ben_down = TRIGRAMS[ben_bits[:3]][0]
    ben_up = TRIGRAMS[ben_bits[3:]][0]
    bian_down = TRIGRAMS[bian_bits[:3]][0]
    bian_up = TRIGRAMS[bian_bits[3:]][0]

    ben_gua = GUA_LOOKUP[(ben_up, ben_down)]
    bian_gua = GUA_LOOKUP[(bian_up, bian_down)]
    gong_wx = ben_gua["gong_wuxing"]
    head_gua = GONG_HEAD[ben_gua["gong"]]

    ben_zhis = NAJIA[ben_down][0] + NAJIA[ben_up][1]
    bian_zhis = NAJIA[bian_down][0] + NAJIA[bian_up][1]
    head_zhis = NAJIA[head_gua["down"]][0] + NAJIA[head_gua["up"]][1]
    ls_start = LIUSHEN_START[day_gan]

    # 检查主卦缺哪些六亲
    present_lq = {get_liuqin(gong_wx, ZHI_WUXING[z]) for z in ben_zhis}
    missing_lq = [lq for lq in ["父母", "官鬼", "兄弟", "妻财", "子孙"] if lq not in present_lq]

    rows = []
    moving_indices = []
    dark_moving_indices = []

    for i in range(6):
        pos = i + 1
        y_bit, is_mov = yaos[i]
        bz = ben_zhis[i]
        b_wx = ZHI_WUXING[bz]
        b_lq = get_liuqin(gong_wx, b_wx)

        vz = bian_zhis[i]
        v_wx = ZHI_WUXING[vz]
        v_lq = get_liuqin(gong_wx, v_wx)

        cz = head_zhis[i]
        c_wx = ZHI_WUXING[cz]
        c_lq = get_liuqin(gong_wx, c_wx)

        shen = LIUSHEN_ORDER[(ls_start + i) % 6]
        m_rel = eval_month_relation(month_zhi, bz)
        d_rel = eval_day_relation(day_zhi, bz, is_mov)
        base_score = m_rel["score"] + d_rel["score"]

        # 暗动 / 日破初判（非特殊动爻生扶前之基线）
        day_chong_status = None
        if not is_mov and CHONG_MAP[day_zhi] == bz:
            if bz in xunkong:
                day_chong_status = "冲空暗动(不论旺衰短期有用)"
                dark_moving_indices.append(pos)
            elif m_rel["score"] > 0 or (month_zhi in YUE_YOUQI and bz in YUE_YOUQI[month_zhi] and bz in {"子", "卯", "午", "酉"}):
                day_chong_status = "旺/有气暗动(短期有用)"
                dark_moving_indices.append(pos)
            else:
                day_chong_status = "日破/冲散(除非得卦中动爻生旺或用旺世兴之世爻)"

        # 动变组合标签
        mov_tags = []
        is_useless_cand = False
        if is_mov:
            moving_indices.append(pos)
            if (bz, vz) in JIN_JIXIONG:
                mov_tags.append("化进神(吉凶真进)")
            elif (bz, vz) in TUI_JIXIONG:
                mov_tags.append("化退神(常规无用)")
                is_useless_cand = True
            if bz == vz:
                mov_tags.append("爻变伏吟")
            if CHONG_MAP[bz] == vz:
                mov_tags.append("爻变反吟(化冲)")
            if HE_MAP[bz] == vz:
                mov_tags.append("化绊(动变相合)")
            if WUXING_SHENG[v_wx] == b_wx:
                mov_tags.append("回头生")
            elif WUXING_KE[v_wx] == b_wx:
                mov_tags.append("回头克(常规无用)")
                is_useless_cand = True
            # 变爻吉凶两绝两墓
            if bz == "子" and vz == "巳":
                mov_tags.append("化绝(子化巳,须排反吟)")
                is_useless_cand = True
            elif bz == "酉" and vz == "寅":
                mov_tags.append("化绝(酉化寅)")
                is_useless_cand = True
            elif b_wx == "木" and vz == "未":
                mov_tags.append("化墓(木化未;作用他爻不为真墓)")
            elif b_wx == "火" and vz == "戌":
                mov_tags.append("化墓(火化戌;作用他爻不为真墓)")

            v_m_rel = eval_month_relation(month_zhi, vz)
            v_d_rel = eval_day_relation(day_zhi, vz, True)
            if CHONG_MAP[month_zhi] == vz:
                mov_tags.append("变爻临月破(无回头生克进退且非世爻则为真化破无用)")
            if vz in xunkong:
                mov_tags.append("变爻旬空(吉凶非真空,应期算空)")
            if CHONG_MAP[day_zhi] == vz:
                mov_tags.append("变爻受日冲(月旺/空则化暗动,月衰则化散)")

        # 特殊日月组合检验
        special_sun_moon = None
        m_high_pos = (month_zhi == bz or HE_MAP[month_zhi] == bz)
        d_high_pos = (day_zhi == bz or (not is_mov and HE_MAP[day_zhi] == bz))
        m_gen_pos = (WUXING_SHENG[ZHI_WUXING[month_zhi]] == b_wx or ZHI_WUXING[month_zhi] == b_wx)
        d_gen_pos = (WUXING_SHENG[ZHI_WUXING[day_zhi]] == b_wx or ZHI_WUXING[day_zhi] == b_wx)
        if (m_high_pos and (d_high_pos or d_gen_pos)) or (d_high_pos and m_gen_pos):
            special_sun_moon = "旺相式特殊日月组合"
        elif CHONG_MAP[month_zhi] == bz and (
            WUXING_KE[ZHI_WUXING[day_zhi]] == b_wx
            or (b_wx == "木" and day_zhi == "未")
            or (b_wx == "火" and day_zhi == "戌")
            or (bz == "子" and day_zhi == "巳")
            or (bz == "酉" and day_zhi == "寅")
        ):
            special_sun_moon = "衰败式特殊日月组合(月破兼日克/墓/绝)"

        role = []
        if pos == ben_gua["shi"]:
            role.append("世")
        if pos == ben_gua["ying"]:
            role.append("应")
        if pos == 5:
            role.append("君(五爻)")

        rows.append({
            "pos": pos,
            "role": "/".join(role),
            "shen": shen,
            "ben_yao": f"{'—' if y_bit else '- -'}{' O' if (is_mov and y_bit) else (' X' if is_mov else '')}",
            "ben_zhi": bz, "ben_wx": b_wx, "ben_lq": b_lq,
            "xunkong": bz in xunkong,
            "month_rel": m_rel,
            "day_rel": d_rel,
            "base_sun_moon_score": base_score,
            "special_sun_moon": special_sun_moon,
            "day_chong_status": day_chong_status,
            "is_moving": is_mov,
            "bian_zhi": vz if is_mov else f"({vz})",
            "bian_wx": v_wx,
            "bian_lq": v_lq,
            "mov_tags": mov_tags,
            "is_useless_cand": is_useless_cand,
            "cang_zhi": cz, "cang_wx": c_wx, "cang_lq": c_lq,
            "is_fushen": c_lq in missing_lq,
            "changsheng_month": get_changsheng(b_wx, month_zhi),
            "changsheng_day": get_changsheng(b_wx, day_zhi),
        })

    # 检查吉凶层三合局候选与冲局预警
    sanhe_alerts = []
    mov_and_dark_zhis = {rows[p-1]["ben_zhi"] for p in moving_indices + dark_moving_indices}
    if len(moving_indices) + len(dark_moving_indices) >= 3:
        for s_set, s_wx, s_mid in SANHE_SETS:
            if s_set.issubset(mov_and_dark_zhis):
                clash_hit = [z for z in s_set if CHONG_MAP[z] in mov_and_dark_zhis]
                status = f" [警告:被{clash_hit}动冲破局]" if clash_hit else " [有效成局]"
                sanhe_alerts.append(f"主卦三爻动三合{s_wx}局(中神{s_mid}){status}")
    for label, p1, p2 in [("内卦一三动变", 1, 3), ("外卦四六动变", 4, 6)]:
        if rows[p1-1]["is_moving"] and rows[p2-1]["is_moving"]:
            z_set = {rows[p1-1]["ben_zhi"], rows[p1-1]["bian_zhi"], rows[p2-1]["ben_zhi"], rows[p2-1]["bian_zhi"]}
            mov_only = {rows[p1-1]["ben_zhi"], rows[p2-1]["ben_zhi"]}
            for s_set, s_wx, s_mid in SANHE_SETS:
                if s_set.issubset(z_set):
                    clash_hit = [z for z in mov_only if CHONG_MAP[z] in mov_and_dark_zhis]
                    status = f" [警告:动爻{clash_hit}受动冲破局]" if clash_hit else " [有效成局]"
                    sanhe_alerts.append(f"{label}三合{s_wx}局(中神{s_mid}){status}")

    # 灾卦预警初检 (第48章4公式针对世爻)
    zaigua_alerts = []
    shi_row_chk = rows[ben_gua["shi"] - 1]
    s_m_ke = (WUXING_KE[ZHI_WUXING[month_zhi]] == shi_row_chk["ben_wx"]) or (CHONG_MAP[month_zhi] == shi_row_chk["ben_zhi"])
    s_d_ke = WUXING_KE[ZHI_WUXING[day_zhi]] == shi_row_chk["ben_wx"]
    gui_mov_ke_shi = [r["pos"] for r in rows if (r["is_moving"] or r["pos"] in dark_moving_indices) and r["ben_lq"] == "官鬼" and WUXING_KE[r["ben_wx"]] == shi_row_chk["ben_wx"]]
    if s_m_ke and s_d_ke:
        zaigua_alerts.append("世爻日月皆克(若兼日月入动再克或世化回头克则触发灾卦公式1/4)")
    if len(gui_mov_ke_shi) >= 2:
        zaigua_alerts.append(f"众鬼发动克世(爻位{gui_mov_ke_shi}，触发灾卦公式2)")
    if shi_row_chk["is_moving"] and shi_row_chk["bian_lq"] == "官鬼" and WUXING_KE[shi_row_chk["bian_wx"]] == shi_row_chk["ben_wx"]:
        zaigua_alerts.append("世爻动变官鬼回头克(触发灾卦公式3)")

    # 心念爻4步定位 (第43章)
    shi_row = rows[ben_gua["shi"] - 1]
    jun_row = rows[4]
    xinnian = None
    shi_duizhi = bian_zhis[ben_gua["shi"] - 1]
    shi_duilq = get_liuqin(gong_wx, ZHI_WUXING[shi_duizhi])
    if (not shi_row["is_moving"]) and (shi_duizhi != shi_row["ben_zhi"]):
        xinnian = f"Step1 世之变位静爻: {shi_duilq}{shi_duizhi}"
    elif shi_row["cang_zhi"] != shi_row["ben_zhi"]:
        xinnian = f"Step2 世之藏爻: {shi_row['cang_lq']}{shi_row['cang_zhi']}"
    elif (not jun_row["is_moving"]) and jun_row["pos"] != shi_row["pos"]:
        xinnian = f"Step3 君位五爻: {jun_row['ben_lq']}{jun_row['ben_zhi']}"
    elif jun_row["cang_zhi"] != shi_row["ben_zhi"]:
        xinnian = f"Step4 君位藏爻: {jun_row['cang_lq']}{jun_row['cang_zhi']}"

    # 互化关系
    chonghe_transform = f"{'六冲' if ben_gua['is_liuchong'] else ('六合' if ben_gua['is_liuhe'] else '普通')} -> {'六冲' if bian_gua['is_liuchong'] else ('六合' if bian_gua['is_liuhe'] else '普通')}"
    gua_fanyin = []
    if HOUTIAN_CHONG[ben_up] == bian_up and HOUTIAN_CHONG[ben_down] == bian_down:
        gua_fanyin.append("全卦后天八卦反吟")
    elif HOUTIAN_CHONG[ben_up] == bian_up:
        gua_fanyin.append("外卦后天八卦宫反吟")
    elif HOUTIAN_CHONG[ben_down] == bian_down:
        gua_fanyin.append("内卦后天八卦宫反吟")

    # 卦变克绝 (第24章增删)
    gua_ke = None
    if WUXING_KE[bian_gua["gong_wuxing"]] == gong_wx:
        gua_ke = f"变卦宫({bian_gua['gong']}{bian_gua['gong_wuxing']})回头克本卦宫({ben_gua['gong']}{gong_wx})"

    return {
        "meta": {
            "month": f"{month_zhi}月",
            "day": day_gz,
            "xunkong": f"{xk1}{xk2}",
            "is_jinggua": len(moving_indices) == 0,
            "moving_count": len(moving_indices),
            "dark_moving_positions": dark_moving_indices,
            "shensha": get_shensha(day_gan, day_zhi),
        },
        "ben_gua": ben_gua,
        "bian_gua": bian_gua if moving_indices else None,
        "missing_liuqin": missing_lq,
        "chonghe_transform": chonghe_transform,
        "gua_fanyin": gua_fanyin,
        "gua_ke": gua_ke,
        "sanhe_candidates": sanhe_alerts,
        "zaigua_alerts": zaigua_alerts,
        "xinnian_yao": xinnian,
        "yongshen_input": yongshen,
        "rows": rows,
    }


def print_report(res: dict) -> None:
    m = res["meta"]
    bg, vg = res["ben_gua"], res["bian_gua"]
    print(f"【时空】{m['month']} {m['day']}日 (旬空: {m['xunkong']})")
    print(f"【神煞】{m['shensha']}")
    print(f"【本卦】{bg['name']} ({bg['gong']}宫/{bg['gong_wuxing']} | {bg['tag']} | 世{bg['shi']}应{bg['ying']})")
    if vg:
        print(f"【变卦】{vg['name']} ({vg['gong']}宫/{vg['gong_wuxing']} | {vg['tag']})")
    else:
        print("【卦态】全静卦 (无变卦)")
    print(f"【冲合与全局】{res['chonghe_transform']} | 缺六亲: {res['missing_liuqin'] or '无'}")
    if res["gua_fanyin"]:
        print(f"【卦宫反吟】{', '.join(res['gua_fanyin'])}")
    if res["gua_ke"]:
        print(f"【卦宫回头克】{res['gua_ke']}")
    if res["sanhe_candidates"]:
        print(f"【三合局候选】{'; '.join(res['sanhe_candidates'])}")
    if res["zaigua_alerts"]:
        print(f"【灾卦预警】{'; '.join(res['zaigua_alerts'])}")
    print(f"【心念爻定位】{res['xinnian_yao']}")
    print("-" * 100)
    print("爻 | 位标 | 六神 | 本爻 | 藏/伏神 | 变位 | 日月状态(基础分) | 特殊/动变提示")
    print("-" * 100)
    for r in reversed(res["rows"]):
        xk_mark = "(空)" if r["xunkong"] else ""
        fushen_mark = f"*{r['cang_lq']}{r['cang_zhi']}{r['cang_wx']}" if r["is_fushen"] else f"{r['cang_lq']}{r['cang_zhi']}"
        bv = f"{r['bian_lq']}{r['bian_zhi']}"
        rel_str = f"月:{','.join(r['month_rel']['tags'])} | 日:{','.join(r['day_rel']['tags'])} ({r['base_sun_moon_score']:+d})"
        extra = []
        if r["special_sun_moon"]:
            extra.append(r["special_sun_moon"])
        if r["day_chong_status"]:
            extra.append(r["day_chong_status"])
        if r["day_rel"]["jx_12"]:
            extra.extend(r["day_rel"]["jx_12"])
        extra.extend(r["mov_tags"])
        print(f"{r['pos']} | {r['role']:8s} | {r['shen']} | {r['ben_lq']}{r['ben_zhi']}{r['ben_wx']}{xk_mark} | {fushen_mark} | {bv} | {rel_str} | {'; '.join(extra)}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="六爻古筮公式化排盘与初判引擎")
    parser.add_argument("--yaos", required=True, help="自初至上6爻，如 101O0X 或 单,拆,重,单,交,拆")
    parser.add_argument("--month", required=True, help="月建地支，如 寅")
    parser.add_argument("--day", required=True, help="日柱干支，如 庚寅")
    parser.add_argument("--yongshen", default=None, help="可选：用神六亲")
    parser.add_argument("--json", action="store_true", help="输出JSON")
    args = parser.parse_args()
    out = analyze(args.yaos, args.month, args.day, args.yongshen)
    if args.json:
        print(json.dumps(out, ensure_ascii=False, indent=2))
    else:
        print_report(out)
