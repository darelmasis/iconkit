import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LoaderIconLight as LoaderIconLightClassic, LoaderIconRegular as LoaderIconRegularClassic, LoaderIconSolid as LoaderIconSolidClassic, LoaderIconThin as LoaderIconThinClassic } from "../static/classic/l.js";
import { LoaderIconDefault as LoaderIconDefaultDuotone, LoaderIconLight as LoaderIconLightDuotone, LoaderIconRegular as LoaderIconRegularDuotone, LoaderIconThin as LoaderIconThinDuotone } from "../static/duotone/l.js";
import { LoaderIconLight as LoaderIconLightSharp, LoaderIconRegular as LoaderIconRegularSharp, LoaderIconSolid as LoaderIconSolidSharp, LoaderIconThin as LoaderIconThinSharp } from "../static/sharp/l.js";
import { LoaderIconLight as LoaderIconLightSharpDuotone, LoaderIconRegular as LoaderIconRegularSharpDuotone, LoaderIconSolid as LoaderIconSolidSharpDuotone, LoaderIconThin as LoaderIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LoaderIconLightClassic,
    "regular": LoaderIconRegularClassic,
    "solid": LoaderIconSolidClassic,
    "thin": LoaderIconThinClassic,
  },
  "duotone": {
    "default": LoaderIconDefaultDuotone,
    "light": LoaderIconLightDuotone,
    "regular": LoaderIconRegularDuotone,
    "thin": LoaderIconThinDuotone,
  },
  "sharp": {
    "light": LoaderIconLightSharp,
    "regular": LoaderIconRegularSharp,
    "solid": LoaderIconSolidSharp,
    "thin": LoaderIconThinSharp,
  },
  "sharp-duotone": {
    "light": LoaderIconLightSharpDuotone,
    "regular": LoaderIconRegularSharpDuotone,
    "solid": LoaderIconSolidSharpDuotone,
    "thin": LoaderIconThinSharpDuotone,
  },
};

export const LoaderIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
