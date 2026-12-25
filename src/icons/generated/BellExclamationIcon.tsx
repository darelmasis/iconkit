import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BellExclamationIconLight as BellExclamationIconLightClassic, BellExclamationIconRegular as BellExclamationIconRegularClassic, BellExclamationIconSolid as BellExclamationIconSolidClassic, BellExclamationIconThin as BellExclamationIconThinClassic } from "../static/classic/b.js";
import { BellExclamationIconDefault as BellExclamationIconDefaultDuotone, BellExclamationIconLight as BellExclamationIconLightDuotone, BellExclamationIconRegular as BellExclamationIconRegularDuotone, BellExclamationIconThin as BellExclamationIconThinDuotone } from "../static/duotone/b.js";
import { BellExclamationIconLight as BellExclamationIconLightSharp, BellExclamationIconRegular as BellExclamationIconRegularSharp, BellExclamationIconSolid as BellExclamationIconSolidSharp, BellExclamationIconThin as BellExclamationIconThinSharp } from "../static/sharp/b.js";
import { BellExclamationIconLight as BellExclamationIconLightSharpDuotone, BellExclamationIconRegular as BellExclamationIconRegularSharpDuotone, BellExclamationIconSolid as BellExclamationIconSolidSharpDuotone, BellExclamationIconThin as BellExclamationIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BellExclamationIconLightClassic,
    "regular": BellExclamationIconRegularClassic,
    "solid": BellExclamationIconSolidClassic,
    "thin": BellExclamationIconThinClassic,
  },
  "duotone": {
    "default": BellExclamationIconDefaultDuotone,
    "light": BellExclamationIconLightDuotone,
    "regular": BellExclamationIconRegularDuotone,
    "thin": BellExclamationIconThinDuotone,
  },
  "sharp": {
    "light": BellExclamationIconLightSharp,
    "regular": BellExclamationIconRegularSharp,
    "solid": BellExclamationIconSolidSharp,
    "thin": BellExclamationIconThinSharp,
  },
  "sharp-duotone": {
    "light": BellExclamationIconLightSharpDuotone,
    "regular": BellExclamationIconRegularSharpDuotone,
    "solid": BellExclamationIconSolidSharpDuotone,
    "thin": BellExclamationIconThinSharpDuotone,
  },
};

export const BellExclamationIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
