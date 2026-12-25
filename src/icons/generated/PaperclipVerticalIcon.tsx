import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { PaperclipVerticalIconLight as PaperclipVerticalIconLightClassic, PaperclipVerticalIconRegular as PaperclipVerticalIconRegularClassic, PaperclipVerticalIconSolid as PaperclipVerticalIconSolidClassic, PaperclipVerticalIconThin as PaperclipVerticalIconThinClassic } from "../static/classic/p.js";
import { PaperclipVerticalIconLight as PaperclipVerticalIconLightDuotone, PaperclipVerticalIconRegular as PaperclipVerticalIconRegularDuotone, PaperclipVerticalIconThin as PaperclipVerticalIconThinDuotone } from "../static/duotone/p.js";
import { PaperclipVerticalIconLight as PaperclipVerticalIconLightSharp, PaperclipVerticalIconRegular as PaperclipVerticalIconRegularSharp, PaperclipVerticalIconSolid as PaperclipVerticalIconSolidSharp, PaperclipVerticalIconThin as PaperclipVerticalIconThinSharp } from "../static/sharp/p.js";
import { PaperclipVerticalIconLight as PaperclipVerticalIconLightSharpDuotone, PaperclipVerticalIconRegular as PaperclipVerticalIconRegularSharpDuotone, PaperclipVerticalIconThin as PaperclipVerticalIconThinSharpDuotone } from "../static/sharp-duotone/p.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": PaperclipVerticalIconLightClassic,
    "regular": PaperclipVerticalIconRegularClassic,
    "solid": PaperclipVerticalIconSolidClassic,
    "thin": PaperclipVerticalIconThinClassic,
  },
  "duotone": {
    "light": PaperclipVerticalIconLightDuotone,
    "regular": PaperclipVerticalIconRegularDuotone,
    "thin": PaperclipVerticalIconThinDuotone,
  },
  "sharp": {
    "light": PaperclipVerticalIconLightSharp,
    "regular": PaperclipVerticalIconRegularSharp,
    "solid": PaperclipVerticalIconSolidSharp,
    "thin": PaperclipVerticalIconThinSharp,
  },
  "sharp-duotone": {
    "light": PaperclipVerticalIconLightSharpDuotone,
    "regular": PaperclipVerticalIconRegularSharpDuotone,
    "thin": PaperclipVerticalIconThinSharpDuotone,
  },
};

export const PaperclipVerticalIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
