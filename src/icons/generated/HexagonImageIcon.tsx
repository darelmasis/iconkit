import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonImageIconLight as HexagonImageIconLightClassic, HexagonImageIconRegular as HexagonImageIconRegularClassic, HexagonImageIconSolid as HexagonImageIconSolidClassic, HexagonImageIconThin as HexagonImageIconThinClassic } from "../static/classic/h.js";
import { HexagonImageIconDefault as HexagonImageIconDefaultDuotone, HexagonImageIconLight as HexagonImageIconLightDuotone, HexagonImageIconRegular as HexagonImageIconRegularDuotone, HexagonImageIconThin as HexagonImageIconThinDuotone } from "../static/duotone/h.js";
import { HexagonImageIconLight as HexagonImageIconLightSharp, HexagonImageIconRegular as HexagonImageIconRegularSharp, HexagonImageIconSolid as HexagonImageIconSolidSharp, HexagonImageIconThin as HexagonImageIconThinSharp } from "../static/sharp/h.js";
import { HexagonImageIconLight as HexagonImageIconLightSharpDuotone, HexagonImageIconRegular as HexagonImageIconRegularSharpDuotone, HexagonImageIconSolid as HexagonImageIconSolidSharpDuotone, HexagonImageIconThin as HexagonImageIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonImageIconLightClassic,
    "regular": HexagonImageIconRegularClassic,
    "solid": HexagonImageIconSolidClassic,
    "thin": HexagonImageIconThinClassic,
  },
  "duotone": {
    "default": HexagonImageIconDefaultDuotone,
    "light": HexagonImageIconLightDuotone,
    "regular": HexagonImageIconRegularDuotone,
    "thin": HexagonImageIconThinDuotone,
  },
  "sharp": {
    "light": HexagonImageIconLightSharp,
    "regular": HexagonImageIconRegularSharp,
    "solid": HexagonImageIconSolidSharp,
    "thin": HexagonImageIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonImageIconLightSharpDuotone,
    "regular": HexagonImageIconRegularSharpDuotone,
    "solid": HexagonImageIconSolidSharpDuotone,
    "thin": HexagonImageIconThinSharpDuotone,
  },
};

export const HexagonImageIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
