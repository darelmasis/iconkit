import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { HexagonExclamationIconLight as HexagonExclamationIconLightClassic, HexagonExclamationIconRegular as HexagonExclamationIconRegularClassic, HexagonExclamationIconSolid as HexagonExclamationIconSolidClassic, HexagonExclamationIconThin as HexagonExclamationIconThinClassic } from "../static/classic/h.js";
import { HexagonExclamationIconDefault as HexagonExclamationIconDefaultDuotone, HexagonExclamationIconLight as HexagonExclamationIconLightDuotone, HexagonExclamationIconRegular as HexagonExclamationIconRegularDuotone, HexagonExclamationIconThin as HexagonExclamationIconThinDuotone } from "../static/duotone/h.js";
import { HexagonExclamationIconLight as HexagonExclamationIconLightSharp, HexagonExclamationIconRegular as HexagonExclamationIconRegularSharp, HexagonExclamationIconSolid as HexagonExclamationIconSolidSharp, HexagonExclamationIconThin as HexagonExclamationIconThinSharp } from "../static/sharp/h.js";
import { HexagonExclamationIconLight as HexagonExclamationIconLightSharpDuotone, HexagonExclamationIconRegular as HexagonExclamationIconRegularSharpDuotone, HexagonExclamationIconSolid as HexagonExclamationIconSolidSharpDuotone, HexagonExclamationIconThin as HexagonExclamationIconThinSharpDuotone } from "../static/sharp-duotone/h.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": HexagonExclamationIconLightClassic,
    "regular": HexagonExclamationIconRegularClassic,
    "solid": HexagonExclamationIconSolidClassic,
    "thin": HexagonExclamationIconThinClassic,
  },
  "duotone": {
    "default": HexagonExclamationIconDefaultDuotone,
    "light": HexagonExclamationIconLightDuotone,
    "regular": HexagonExclamationIconRegularDuotone,
    "thin": HexagonExclamationIconThinDuotone,
  },
  "sharp": {
    "light": HexagonExclamationIconLightSharp,
    "regular": HexagonExclamationIconRegularSharp,
    "solid": HexagonExclamationIconSolidSharp,
    "thin": HexagonExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": HexagonExclamationIconLightSharpDuotone,
    "regular": HexagonExclamationIconRegularSharpDuotone,
    "solid": HexagonExclamationIconSolidSharpDuotone,
    "thin": HexagonExclamationIconThinSharpDuotone,
  },
};

export const HexagonExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
