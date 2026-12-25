import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RedoAltIconLight as RedoAltIconLightClassic, RedoAltIconRegular as RedoAltIconRegularClassic, RedoAltIconSolid as RedoAltIconSolidClassic, RedoAltIconThin as RedoAltIconThinClassic } from "../static/classic/r.js";
import { RedoAltIconDefault as RedoAltIconDefaultDuotone, RedoAltIconLight as RedoAltIconLightDuotone, RedoAltIconRegular as RedoAltIconRegularDuotone, RedoAltIconThin as RedoAltIconThinDuotone } from "../static/duotone/r.js";
import { RedoAltIconLight as RedoAltIconLightSharp, RedoAltIconRegular as RedoAltIconRegularSharp, RedoAltIconSolid as RedoAltIconSolidSharp, RedoAltIconThin as RedoAltIconThinSharp } from "../static/sharp/r.js";
import { RedoAltIconLight as RedoAltIconLightSharpDuotone, RedoAltIconRegular as RedoAltIconRegularSharpDuotone, RedoAltIconSolid as RedoAltIconSolidSharpDuotone, RedoAltIconThin as RedoAltIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RedoAltIconLightClassic,
    "regular": RedoAltIconRegularClassic,
    "solid": RedoAltIconSolidClassic,
    "thin": RedoAltIconThinClassic,
  },
  "duotone": {
    "default": RedoAltIconDefaultDuotone,
    "light": RedoAltIconLightDuotone,
    "regular": RedoAltIconRegularDuotone,
    "thin": RedoAltIconThinDuotone,
  },
  "sharp": {
    "light": RedoAltIconLightSharp,
    "regular": RedoAltIconRegularSharp,
    "solid": RedoAltIconSolidSharp,
    "thin": RedoAltIconThinSharp,
  },
  "sharp-duotone": {
    "light": RedoAltIconLightSharpDuotone,
    "regular": RedoAltIconRegularSharpDuotone,
    "solid": RedoAltIconSolidSharpDuotone,
    "thin": RedoAltIconThinSharpDuotone,
  },
};

export const RedoAltIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
