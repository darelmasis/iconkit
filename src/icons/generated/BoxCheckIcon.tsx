import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BoxCheckIconLight as BoxCheckIconLightClassic, BoxCheckIconRegular as BoxCheckIconRegularClassic, BoxCheckIconSolid as BoxCheckIconSolidClassic, BoxCheckIconThin as BoxCheckIconThinClassic } from "../static/classic/b.js";
import { BoxCheckIconDefault as BoxCheckIconDefaultDuotone, BoxCheckIconLight as BoxCheckIconLightDuotone, BoxCheckIconRegular as BoxCheckIconRegularDuotone, BoxCheckIconThin as BoxCheckIconThinDuotone } from "../static/duotone/b.js";
import { BoxCheckIconLight as BoxCheckIconLightSharp, BoxCheckIconRegular as BoxCheckIconRegularSharp, BoxCheckIconSolid as BoxCheckIconSolidSharp, BoxCheckIconThin as BoxCheckIconThinSharp } from "../static/sharp/b.js";
import { BoxCheckIconLight as BoxCheckIconLightSharpDuotone, BoxCheckIconRegular as BoxCheckIconRegularSharpDuotone, BoxCheckIconSolid as BoxCheckIconSolidSharpDuotone, BoxCheckIconThin as BoxCheckIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BoxCheckIconLightClassic,
    "regular": BoxCheckIconRegularClassic,
    "solid": BoxCheckIconSolidClassic,
    "thin": BoxCheckIconThinClassic,
  },
  "duotone": {
    "default": BoxCheckIconDefaultDuotone,
    "light": BoxCheckIconLightDuotone,
    "regular": BoxCheckIconRegularDuotone,
    "thin": BoxCheckIconThinDuotone,
  },
  "sharp": {
    "light": BoxCheckIconLightSharp,
    "regular": BoxCheckIconRegularSharp,
    "solid": BoxCheckIconSolidSharp,
    "thin": BoxCheckIconThinSharp,
  },
  "sharp-duotone": {
    "light": BoxCheckIconLightSharpDuotone,
    "regular": BoxCheckIconRegularSharpDuotone,
    "solid": BoxCheckIconSolidSharpDuotone,
    "thin": BoxCheckIconThinSharpDuotone,
  },
};

export const BoxCheckIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
