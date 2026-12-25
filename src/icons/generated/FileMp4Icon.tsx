import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMp4IconLight as FileMp4IconLightClassic, FileMp4IconRegular as FileMp4IconRegularClassic, FileMp4IconSolid as FileMp4IconSolidClassic, FileMp4IconThin as FileMp4IconThinClassic } from "../static/classic/f.js";
import { FileMp4IconDefault as FileMp4IconDefaultDuotone, FileMp4IconLight as FileMp4IconLightDuotone, FileMp4IconRegular as FileMp4IconRegularDuotone, FileMp4IconThin as FileMp4IconThinDuotone } from "../static/duotone/f.js";
import { FileMp4IconLight as FileMp4IconLightSharp, FileMp4IconRegular as FileMp4IconRegularSharp, FileMp4IconSolid as FileMp4IconSolidSharp, FileMp4IconThin as FileMp4IconThinSharp } from "../static/sharp/f.js";
import { FileMp4IconLight as FileMp4IconLightSharpDuotone, FileMp4IconRegular as FileMp4IconRegularSharpDuotone, FileMp4IconSolid as FileMp4IconSolidSharpDuotone, FileMp4IconThin as FileMp4IconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMp4IconLightClassic,
    "regular": FileMp4IconRegularClassic,
    "solid": FileMp4IconSolidClassic,
    "thin": FileMp4IconThinClassic,
  },
  "duotone": {
    "default": FileMp4IconDefaultDuotone,
    "light": FileMp4IconLightDuotone,
    "regular": FileMp4IconRegularDuotone,
    "thin": FileMp4IconThinDuotone,
  },
  "sharp": {
    "light": FileMp4IconLightSharp,
    "regular": FileMp4IconRegularSharp,
    "solid": FileMp4IconSolidSharp,
    "thin": FileMp4IconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMp4IconLightSharpDuotone,
    "regular": FileMp4IconRegularSharpDuotone,
    "solid": FileMp4IconSolidSharpDuotone,
    "thin": FileMp4IconThinSharpDuotone,
  },
};

export const FileMp4Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
