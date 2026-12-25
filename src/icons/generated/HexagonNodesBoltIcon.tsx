import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonNodesBoltIconLight as HexagonNodesBoltIconLightClassic, HexagonNodesBoltIconRegular as HexagonNodesBoltIconRegularClassic, HexagonNodesBoltIconSolid as HexagonNodesBoltIconSolidClassic, HexagonNodesBoltIconThin as HexagonNodesBoltIconThinClassic } from "../static/classic/h.js";
import { HexagonNodesBoltIconDefault as HexagonNodesBoltIconDefaultDuotone, HexagonNodesBoltIconLight as HexagonNodesBoltIconLightDuotone, HexagonNodesBoltIconRegular as HexagonNodesBoltIconRegularDuotone, HexagonNodesBoltIconThin as HexagonNodesBoltIconThinDuotone } from "../static/duotone/h.js";
import { HexagonNodesBoltIconLight as HexagonNodesBoltIconLightSharp, HexagonNodesBoltIconRegular as HexagonNodesBoltIconRegularSharp, HexagonNodesBoltIconSolid as HexagonNodesBoltIconSolidSharp, HexagonNodesBoltIconThin as HexagonNodesBoltIconThinSharp } from "../static/sharp/h.js";
import { HexagonNodesBoltIconLight as HexagonNodesBoltIconLightSharpDuotone, HexagonNodesBoltIconRegular as HexagonNodesBoltIconRegularSharpDuotone, HexagonNodesBoltIconSolid as HexagonNodesBoltIconSolidSharpDuotone, HexagonNodesBoltIconThin as HexagonNodesBoltIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonNodesBoltIconLightClassic,
    "regular": HexagonNodesBoltIconRegularClassic,
    "solid": HexagonNodesBoltIconSolidClassic,
    "thin": HexagonNodesBoltIconThinClassic,
  },
  "duotone": {
    "default": HexagonNodesBoltIconDefaultDuotone,
    "light": HexagonNodesBoltIconLightDuotone,
    "regular": HexagonNodesBoltIconRegularDuotone,
    "thin": HexagonNodesBoltIconThinDuotone,
  },
  "sharp": {
    "light": HexagonNodesBoltIconLightSharp,
    "regular": HexagonNodesBoltIconRegularSharp,
    "solid": HexagonNodesBoltIconSolidSharp,
    "thin": HexagonNodesBoltIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonNodesBoltIconLightSharpDuotone,
    "regular": HexagonNodesBoltIconRegularSharpDuotone,
    "solid": HexagonNodesBoltIconSolidSharpDuotone,
    "thin": HexagonNodesBoltIconThinSharpDuotone,
  },
};

export const HexagonNodesBoltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
