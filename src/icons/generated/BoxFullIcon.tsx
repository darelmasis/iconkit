import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxFullIconLight as BoxFullIconLightClassic, BoxFullIconRegular as BoxFullIconRegularClassic, BoxFullIconSolid as BoxFullIconSolidClassic, BoxFullIconThin as BoxFullIconThinClassic } from "../static/classic/b.js";
import { BoxFullIconDefault as BoxFullIconDefaultDuotone, BoxFullIconLight as BoxFullIconLightDuotone, BoxFullIconRegular as BoxFullIconRegularDuotone, BoxFullIconThin as BoxFullIconThinDuotone } from "../static/duotone/b.js";
import { BoxFullIconLight as BoxFullIconLightSharp, BoxFullIconRegular as BoxFullIconRegularSharp, BoxFullIconSolid as BoxFullIconSolidSharp, BoxFullIconThin as BoxFullIconThinSharp } from "../static/sharp/b.js";
import { BoxFullIconLight as BoxFullIconLightSharpDuotone, BoxFullIconRegular as BoxFullIconRegularSharpDuotone, BoxFullIconSolid as BoxFullIconSolidSharpDuotone, BoxFullIconThin as BoxFullIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxFullIconLightClassic,
    "regular": BoxFullIconRegularClassic,
    "solid": BoxFullIconSolidClassic,
    "thin": BoxFullIconThinClassic,
  },
  "duotone": {
    "default": BoxFullIconDefaultDuotone,
    "light": BoxFullIconLightDuotone,
    "regular": BoxFullIconRegularDuotone,
    "thin": BoxFullIconThinDuotone,
  },
  "sharp": {
    "light": BoxFullIconLightSharp,
    "regular": BoxFullIconRegularSharp,
    "solid": BoxFullIconSolidSharp,
    "thin": BoxFullIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxFullIconLightSharpDuotone,
    "regular": BoxFullIconRegularSharpDuotone,
    "solid": BoxFullIconSolidSharpDuotone,
    "thin": BoxFullIconThinSharpDuotone,
  },
};

export const BoxFullIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
