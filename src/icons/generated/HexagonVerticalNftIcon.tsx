import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonVerticalNftIconLight as HexagonVerticalNftIconLightClassic, HexagonVerticalNftIconRegular as HexagonVerticalNftIconRegularClassic, HexagonVerticalNftIconSolid as HexagonVerticalNftIconSolidClassic, HexagonVerticalNftIconThin as HexagonVerticalNftIconThinClassic } from "../static/classic/h.js";
import { HexagonVerticalNftIconDefault as HexagonVerticalNftIconDefaultDuotone, HexagonVerticalNftIconLight as HexagonVerticalNftIconLightDuotone, HexagonVerticalNftIconRegular as HexagonVerticalNftIconRegularDuotone, HexagonVerticalNftIconThin as HexagonVerticalNftIconThinDuotone } from "../static/duotone/h.js";
import { HexagonVerticalNftIconLight as HexagonVerticalNftIconLightSharp, HexagonVerticalNftIconRegular as HexagonVerticalNftIconRegularSharp, HexagonVerticalNftIconSolid as HexagonVerticalNftIconSolidSharp, HexagonVerticalNftIconThin as HexagonVerticalNftIconThinSharp } from "../static/sharp/h.js";
import { HexagonVerticalNftIconLight as HexagonVerticalNftIconLightSharpDuotone, HexagonVerticalNftIconRegular as HexagonVerticalNftIconRegularSharpDuotone, HexagonVerticalNftIconSolid as HexagonVerticalNftIconSolidSharpDuotone, HexagonVerticalNftIconThin as HexagonVerticalNftIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonVerticalNftIconLightClassic,
    "regular": HexagonVerticalNftIconRegularClassic,
    "solid": HexagonVerticalNftIconSolidClassic,
    "thin": HexagonVerticalNftIconThinClassic,
  },
  "duotone": {
    "default": HexagonVerticalNftIconDefaultDuotone,
    "light": HexagonVerticalNftIconLightDuotone,
    "regular": HexagonVerticalNftIconRegularDuotone,
    "thin": HexagonVerticalNftIconThinDuotone,
  },
  "sharp": {
    "light": HexagonVerticalNftIconLightSharp,
    "regular": HexagonVerticalNftIconRegularSharp,
    "solid": HexagonVerticalNftIconSolidSharp,
    "thin": HexagonVerticalNftIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonVerticalNftIconLightSharpDuotone,
    "regular": HexagonVerticalNftIconRegularSharpDuotone,
    "solid": HexagonVerticalNftIconSolidSharpDuotone,
    "thin": HexagonVerticalNftIconThinSharpDuotone,
  },
};

export const HexagonVerticalNftIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
