import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonCheckIconLight as HexagonCheckIconLightClassic, HexagonCheckIconRegular as HexagonCheckIconRegularClassic, HexagonCheckIconSolid as HexagonCheckIconSolidClassic, HexagonCheckIconThin as HexagonCheckIconThinClassic } from "../static/classic/h.js";
import { HexagonCheckIconDefault as HexagonCheckIconDefaultDuotone, HexagonCheckIconLight as HexagonCheckIconLightDuotone, HexagonCheckIconRegular as HexagonCheckIconRegularDuotone, HexagonCheckIconThin as HexagonCheckIconThinDuotone } from "../static/duotone/h.js";
import { HexagonCheckIconLight as HexagonCheckIconLightSharp, HexagonCheckIconRegular as HexagonCheckIconRegularSharp, HexagonCheckIconSolid as HexagonCheckIconSolidSharp, HexagonCheckIconThin as HexagonCheckIconThinSharp } from "../static/sharp/h.js";
import { HexagonCheckIconLight as HexagonCheckIconLightSharpDuotone, HexagonCheckIconRegular as HexagonCheckIconRegularSharpDuotone, HexagonCheckIconSolid as HexagonCheckIconSolidSharpDuotone, HexagonCheckIconThin as HexagonCheckIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonCheckIconLightClassic,
    "regular": HexagonCheckIconRegularClassic,
    "solid": HexagonCheckIconSolidClassic,
    "thin": HexagonCheckIconThinClassic,
  },
  "duotone": {
    "default": HexagonCheckIconDefaultDuotone,
    "light": HexagonCheckIconLightDuotone,
    "regular": HexagonCheckIconRegularDuotone,
    "thin": HexagonCheckIconThinDuotone,
  },
  "sharp": {
    "light": HexagonCheckIconLightSharp,
    "regular": HexagonCheckIconRegularSharp,
    "solid": HexagonCheckIconSolidSharp,
    "thin": HexagonCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonCheckIconLightSharpDuotone,
    "regular": HexagonCheckIconRegularSharpDuotone,
    "solid": HexagonCheckIconSolidSharpDuotone,
    "thin": HexagonCheckIconThinSharpDuotone,
  },
};

export const HexagonCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
