import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonEqualsIconLight as HexagonEqualsIconLightClassic, HexagonEqualsIconRegular as HexagonEqualsIconRegularClassic, HexagonEqualsIconSolid as HexagonEqualsIconSolidClassic, HexagonEqualsIconThin as HexagonEqualsIconThinClassic } from "../static/classic/h.js";
import { HexagonEqualsIconDefault as HexagonEqualsIconDefaultDuotone, HexagonEqualsIconLight as HexagonEqualsIconLightDuotone, HexagonEqualsIconRegular as HexagonEqualsIconRegularDuotone, HexagonEqualsIconThin as HexagonEqualsIconThinDuotone } from "../static/duotone/h.js";
import { HexagonEqualsIconLight as HexagonEqualsIconLightSharp, HexagonEqualsIconRegular as HexagonEqualsIconRegularSharp, HexagonEqualsIconSolid as HexagonEqualsIconSolidSharp, HexagonEqualsIconThin as HexagonEqualsIconThinSharp } from "../static/sharp/h.js";
import { HexagonEqualsIconLight as HexagonEqualsIconLightSharpDuotone, HexagonEqualsIconRegular as HexagonEqualsIconRegularSharpDuotone, HexagonEqualsIconSolid as HexagonEqualsIconSolidSharpDuotone, HexagonEqualsIconThin as HexagonEqualsIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonEqualsIconLightClassic,
    "regular": HexagonEqualsIconRegularClassic,
    "solid": HexagonEqualsIconSolidClassic,
    "thin": HexagonEqualsIconThinClassic,
  },
  "duotone": {
    "default": HexagonEqualsIconDefaultDuotone,
    "light": HexagonEqualsIconLightDuotone,
    "regular": HexagonEqualsIconRegularDuotone,
    "thin": HexagonEqualsIconThinDuotone,
  },
  "sharp": {
    "light": HexagonEqualsIconLightSharp,
    "regular": HexagonEqualsIconRegularSharp,
    "solid": HexagonEqualsIconSolidSharp,
    "thin": HexagonEqualsIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonEqualsIconLightSharpDuotone,
    "regular": HexagonEqualsIconRegularSharpDuotone,
    "solid": HexagonEqualsIconSolidSharpDuotone,
    "thin": HexagonEqualsIconThinSharpDuotone,
  },
};

export const HexagonEqualsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
