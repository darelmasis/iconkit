import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FileMp3IconLight as FileMp3IconLightClassic, FileMp3IconRegular as FileMp3IconRegularClassic, FileMp3IconSolid as FileMp3IconSolidClassic, FileMp3IconThin as FileMp3IconThinClassic } from "../static/classic/f.js";
import { FileMp3IconDefault as FileMp3IconDefaultDuotone, FileMp3IconLight as FileMp3IconLightDuotone, FileMp3IconRegular as FileMp3IconRegularDuotone, FileMp3IconThin as FileMp3IconThinDuotone } from "../static/duotone/f.js";
import { FileMp3IconLight as FileMp3IconLightSharp, FileMp3IconRegular as FileMp3IconRegularSharp, FileMp3IconSolid as FileMp3IconSolidSharp, FileMp3IconThin as FileMp3IconThinSharp } from "../static/sharp/f.js";
import { FileMp3IconLight as FileMp3IconLightSharpDuotone, FileMp3IconRegular as FileMp3IconRegularSharpDuotone, FileMp3IconSolid as FileMp3IconSolidSharpDuotone, FileMp3IconThin as FileMp3IconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FileMp3IconLightClassic,
    "regular": FileMp3IconRegularClassic,
    "solid": FileMp3IconSolidClassic,
    "thin": FileMp3IconThinClassic,
  },
  "duotone": {
    "default": FileMp3IconDefaultDuotone,
    "light": FileMp3IconLightDuotone,
    "regular": FileMp3IconRegularDuotone,
    "thin": FileMp3IconThinDuotone,
  },
  "sharp": {
    "light": FileMp3IconLightSharp,
    "regular": FileMp3IconRegularSharp,
    "solid": FileMp3IconSolidSharp,
    "thin": FileMp3IconThinSharp,
  },
  "sharp-duotone": {
    "light": FileMp3IconLightSharpDuotone,
    "regular": FileMp3IconRegularSharpDuotone,
    "solid": FileMp3IconSolidSharpDuotone,
    "thin": FileMp3IconThinSharpDuotone,
  },
};

export const FileMp3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
